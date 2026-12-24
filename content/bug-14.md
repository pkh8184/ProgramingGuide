# 버그 14: 저장했는데 0이 나온다
> 저장과 불러오기 사이에서 값이 사라지는 곳을 찾는다.

## 증상

최고 점수 120을 저장했다. 다시 불러오면 0이다. 오류는 없다.

## 문제 코드

```csharp file
using UnityEngine;

public class BestScoreSave : MonoBehaviour
{
    private void Start()
    {
        SaveBest(120);
        Debug.Log($"최고 {LoadBest()}");
        // 목표: 최고 120
        // 출력: 최고 0
    }

    private void SaveBest(int score)
    {
        PlayerPrefs.SetInt("Bug14HighScore", score);
        PlayerPrefs.Save();
    }

    private int LoadBest()
    {
        return PlayerPrefs.GetInt("Bug14BestScore", 0);
    }
}
```

## 확인하는 방법

저장한 직후 **같은 이름이 있는지** 묻는다. `False`면 불러오기 쪽의 이름이나 자료형이 다르다.

```csharp
Debug.Log(PlayerPrefs.HasKey("Bug14BestScore"));
```

`True`인데도 0이면 누군가 0으로 다시 저장한 것이다. `SetInt`를 검색해 쓰는 곳을 모두 찾는다.

<details class="answer"><summary>힌트 보기</summary>

- `GetInt`는 이름이 없어도 오류를 내지 않는다. 무엇을 돌려주는가?
- 두 함수에 적힌 큰따옴표 안의 글자를 한 글자씩 비교한다.

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

저장은 `HighScore`, 불러오기는 `BestScore`다. 없는 이름이라 두 번째 값인 0을 돌려준다.

이름을 고정값 하나로 만들면 다르게 적을 수 없다. 철자가 틀리면 컴파일 오류가 난다.

```csharp file
using UnityEngine;

public class BestScoreSave : MonoBehaviour
{
    private const string BestKey = "Bug14BestScore";

    private void Start()
    {
        SaveBest(120);
        Debug.Log($"최고 {LoadBest()}");
        // 출력: 최고 120
    }

    private void SaveBest(int score)
    {
        PlayerPrefs.SetInt(BestKey, score);
        PlayerPrefs.Save();
    }

    private int LoadBest()
    {
        return PlayerPrefs.GetInt(BestKey, 0);
    }
}
```

</details>

## 0이 나오는 다른 원인

| 원인 | 확인하는 방법 |
|---|---|
| `SetFloat`로 저장하고 `GetInt`로 읽는다 | 두 함수의 자료형을 맞춘다 |
| 불러오기 전에 0을 저장한다 | 시작할 때 저장하는 코드가 있는지 본다 |
| `DeleteAll`이 남아 있다 | 시험용 코드를 검색한다 |
| 앱이 갑자기 종료되었다 | 중요한 순간마다 `PlayerPrefs.Save()`를 부른다 |

## JSON으로 저장할 때

`JsonUtility`는 저장하지 못하는 것을 **조용히 뺀다**. 아래 중 하나면 불러온 값이 비어 있다.

- 클래스에 `[Serializable]`이 없다. 목록 안에 든 클래스에도 필요하다.
- 변수가 `private`이고 `[SerializeField]`도 없다.
- `public int Gold { get; set; }` 같은 프로퍼티다.
- `Dictionary`다. 리스트로 바꿔 저장한다.

저장 직전에 `Debug.Log(json);`으로 글자를 직접 보면 무엇이 빠졌는지 바로 안다.

## 같은 실수가 나는 곳

- 태그, 장면 이름, 애니메이터의 변수 이름도 글자로 찾는다. 고정값으로 모아 둔다.
- 휴대폰에서 `OnApplicationQuit`에만 저장한다. 불리지 않고 종료될 수 있다. [앱의 상태](app-state.html)를 본다.
