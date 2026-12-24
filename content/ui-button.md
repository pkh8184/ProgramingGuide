# 버튼과 입력 UI
> 버튼, 슬라이더, 토글, 글자 입력을 코드와 연결한다.

## 버튼

**UI > Button - TextMeshPro**로 만든다. 연결 방법은 두 가지다.

| 방법 | 장점 | 단점 | 추천 상황 |
|---|---|---|---|
| Inspector의 On Click에 연결 | 코드가 짧다 | 함수 이름을 바꾸면 연결이 끊긴다 | 간단한 메뉴 |
| 코드의 `onClick.AddListener` | 코드만 보고 연결을 알 수 있다 | 몇 줄 더 적는다 | 버튼이 많거나 실행 중에 생길 때 |

## 설정 창 만들기

```csharp file
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class SettingsPanel : MonoBehaviour
{
    [SerializeField] private Button closeButton;
    [SerializeField] private Slider volumeSlider;
    [SerializeField] private Toggle vibrationToggle;
    [SerializeField] private TMP_InputField nameInput;

    private void Awake()
    {
        volumeSlider.SetValueWithoutNotify(PlayerPrefs.GetFloat("Volume", 1f));
        AudioListener.volume = volumeSlider.value;

        closeButton.onClick.AddListener(Close);
        volumeSlider.onValueChanged.AddListener(ChangeVolume);
        vibrationToggle.onValueChanged.AddListener(ChangeVibration);
        nameInput.onEndEdit.AddListener(ChangeName);
    }

    private void ChangeVolume(float value)
    {
        AudioListener.volume = value;
        PlayerPrefs.SetFloat("Volume", value);
    }

    private void ChangeVibration(bool isOn)
    {
        PlayerPrefs.SetInt("Vibration", isOn ? 1 : 0);
    }

    private void ChangeName(string value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            Debug.Log("이름을 입력해야 한다");
            return;
        }
        PlayerPrefs.SetString("Name", value.Trim());
    }

    private void Close()
    {
        gameObject.SetActive(false);
    }
}
```

| UI | 신호 | 전달되는 값 |
|---|---|---|
| Button | `onClick` | 없음 |
| Slider | `onValueChanged` | `float` |
| Toggle | `onValueChanged` | `bool` |
| 글자 입력 | `onEndEdit` | `string` |

`SetValueWithoutNotify`는 신호를 보내지 않고 값만 바꾼다. 저장된 값을 처음 표시할 때 쓴다.

설정 창이 처음부터 꺼져 있으면 `Awake`도 창을 처음 열 때 실행된다. 저장된 소리 크기를 게임 시작부터 적용하려면 [SoundManager](sound.html)처럼 항상 켜져 있는 게임오브젝트에서 `AudioListener.volume`을 정한다.

## 누를 수 없게 하기

코인이 부족하면 버튼을 흐리게 하고 누를 수 없게 한다.

```csharp given UnityEngine.UI.Button:buyButton int:coin int:price
buyButton.interactable = coin >= price;
```

눌러도 아무 반응이 없는 버튼보다, 누를 수 없다는 것이 보이는 편이 낫다.

## 버튼이 눌리지 않을 때

1. Hierarchy에 **EventSystem**이 있는가?
2. Canvas에 **Graphic Raycaster**가 있는가?
3. 투명한 그림이나 글자가 버튼을 덮고 있지 않은가? 덮는 쪽의 **Raycast Target**을 끈다.
4. Button의 **Interactable**이 켜져 있는가?
5. EventSystem에 빨간 안내가 보이면 **Replace with InputSystemUIInputModule**을 누른다.

## UX 규칙

- 휴대폰 버튼은 손가락 크기로 만든다. 1080 x 1920 기준으로 높이 120 이상을 권한다.
- 누르면 색이나 크기가 바뀌게 한다. 눌렸는지 알 수 있어야 한다.
- 삭제처럼 되돌릴 수 없는 버튼에는 [확인 창](ui-popup.html)을 넣는다.
