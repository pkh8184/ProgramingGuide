# 버그 19: 휴대폰에서만 나는 문제
> 편집기에서는 되는데 앱으로 만들면 안 되는 코드를 찾는다.

## 증상

편집기에서는 스페이스로 점프하고 기록도 저장된다. 휴대폰에서는 화면을 눌러도 점프하지 않고, 앱을 켤 때마다 기록이 없다.

## 문제 코드

```csharp file
using System.IO;
using UnityEngine;
using UnityEngine.InputSystem;

public class PhoneBug : MonoBehaviour
{
    private const string SavePath = "record.txt";

    private int jumpCount;

    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            jumpCount++;
            Debug.Log($"점프 {jumpCount}");
            File.WriteAllText(SavePath, jumpCount.ToString());
        }
    }
}
```

## 확인하는 방법

휴대폰의 Console을 본다. 오류 문구 없이는 추측만 하게 된다.

1. 빌드 설정에서 **Development Build**를 켜고 휴대폰에 설치한다.
2. USB로 연결하고 USB 디버깅을 허용한다.
3. Package Manager에서 **Android Logcat**을 설치한다.
4. `Window > Analysis > Android Logcat`을 열고 앱을 실행한다.

`NullReferenceException`과 `PhoneBug.Update`가 매 프레임 나온다. 빌드와 설치 방법은 [안드로이드 빌드](app-build.html)를 본다.

<details class="answer"><summary>힌트 보기</summary>

- 휴대폰에 키보드가 연결되어 있는가? 없으면 `Keyboard.current`는 무엇인가?
- `"record.txt"`는 어느 폴더에 저장되는가? 앱이 아무 폴더에나 쓸 수 있는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

- **입력**: 키보드가 없으면 `Keyboard.current`가 `null`이다. 마우스와 터치에 모두 되는 `Pointer.current`를 쓴다.
- **저장**: 폴더를 적지 않은 경로는 휴대폰에서 쓸 수 없다. 앱 전용 폴더인 `persistentDataPath`에 저장한다.

```csharp file
using System.IO;
using UnityEngine;
using UnityEngine.InputSystem;

public class PhoneFixed : MonoBehaviour
{
    private string savePath;
    private int jumpCount;

    private void Awake()
    {
        savePath = Path.Combine(Application.persistentDataPath, "record.txt");
        if (File.Exists(savePath) && int.TryParse(File.ReadAllText(savePath), out int saved))
        {
            jumpCount = saved;
        }
    }

    private void Update()
    {
        if (IsJumpPressed())
        {
            jumpCount++;
            Debug.Log($"점프 {jumpCount}");
            File.WriteAllText(savePath, jumpCount.ToString());
        }
    }

    private bool IsJumpPressed()
    {
        bool isKey = Keyboard.current != null && Keyboard.current.spaceKey.wasPressedThisFrame;
        bool isTouch = Pointer.current != null && Pointer.current.press.wasPressedThisFrame;
        return isKey || isTouch;
    }
}
```

문제 코드에는 불러오는 부분도 없었다. 저장을 고쳐도 기록이 돌아오지 않으므로 함께 넣었다.

</details>

## 휴대폰에서만 달라지는 것

| 증상 | 흔한 원인 | 확인할 곳 |
|---|---|---|
| 버튼이 가려진다 | 카메라 구멍과 둥근 모서리 | [터치와 화면](app-touch.html)의 안전 영역 |
| 글자가 네모로 나온다 | 폰트에 그 글자가 없다 | TMP 폰트의 글자 목록 |
| 인터넷이 안 된다 | 연결 없음, 느린 연결 | 실패했을 때 보여 줄 화면을 만든다 |
| 특정 기능만 없다 | 안 쓰는 코드로 보고 빌드에서 뺐다 | Managed Stripping Level을 낮춰 비교한다 |
| 느리고 뜨겁다 | 겹쳐 그리기, 큰 그림 | [휴대폰에서 측정하기](perf-measure.html) |
| 돌아오면 시간이 뛴다 | 앱이 멈춰 있었다 | [앱의 상태](app-state.html) |

## 같은 실수가 나는 곳

- `Mouse.current`도 휴대폰에서는 비어 있을 수 있다. 화면을 누르는 입력은 `Pointer.current`로 통일한다.
- `Application.dataPath`에 저장한다. 휴대폰에서는 설치 파일을 가리키므로 쓸 수 없다.
- `UnityEditor`를 쓰는 코드가 섞여 있다. 편집기에서는 되고 **빌드가 실패한다**. `Editor` 폴더로 옮긴다.

편집기에서 끝까지 만든 뒤 처음 빌드하면 원인이 여러 개 섞인다. 첫 주에 빌드하고 며칠마다 휴대폰에서 확인한다.
