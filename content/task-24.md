# 과제 24: 음량 설정 저장하기
> 슬라이더로 바꾼 값을 앱을 껐다 켜도 유지한다.

## 만들 것

음량 슬라이더와 `80%` 글자다. 다시 실행하면 마지막에 정한 음량으로 시작한다.

## 장면 준비

1. `UI > Slider`와 `Text - TextMeshPro`를 만든다. 슬라이더의 범위는 0~1이다.
2. 빈 게임오브젝트에 `VolumeTask.cs`를 붙이고 연결한다.
3. 확인용으로 `Audio Source`에 반복되는 소리를 넣는다.

## 조건

- [ ] 처음 실행하면 80%다.
- [ ] 움직이는 동안 소리와 글자가 바로 바뀐다.
- [ ] 실행을 멈췄다 다시 시작해도 값이 남는다.
- [ ] 저장 이름을 두 곳에 따로 적지 않는다.

<details class="answer"><summary>힌트 보기</summary>

- `PlayerPrefs.GetFloat(이름, 0.8f)`의 두 번째 값은 저장된 것이 없을 때 쓰인다.
- 모든 소리의 크기는 `AudioListener.volume`으로 바꾼다.

관련 페이지: [저장하기](save-data.html), [소리와 효과](sound.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class VolumeTask : MonoBehaviour
{
    private const string VolumeKey = "volume";

    [SerializeField] private Slider slider;
    [SerializeField] private TMP_Text label;

    private void Start()
    {
        float saved = PlayerPrefs.GetFloat(VolumeKey, 0.8f);
        slider.SetValueWithoutNotify(saved);
        Apply(saved);
        slider.onValueChanged.AddListener(Change);
    }

    private void Change(float volume)
    {
        Apply(volume);
        PlayerPrefs.SetFloat(VolumeKey, volume);
    }

    private void Apply(float volume)
    {
        AudioListener.volume = volume;
        label.text = $"{Mathf.RoundToInt(volume * 100f)}%";
    }

    private void OnDisable()
    {
        PlayerPrefs.Save();
    }
}
```

`SetFloat`은 값을 기억해 두고, `Save`가 기기에 적는다. 움직일 때마다 `Save`하면 느려질 수 있다.

</details>

## 더 해보기

- 음소거 버튼을 만든다. 다시 누르면 이전 음량으로 돌아온다.
