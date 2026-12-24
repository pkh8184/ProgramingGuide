# 과제 43: 끌 수 있는 화면 흔들림
> 효과를 설정에서 끌 수 있게 만들고 저장한다.

## 만들 것

맞거나 폭발할 때 화면이 흔들린다. 설정의 체크 상자를 끄면 어디서 불러도 흔들리지 않는다.

## 장면 준비

1. 빈 게임오브젝트의 자식으로 카메라를 넣고, 카메라에 `ScreenShake.cs`를 붙인다.
2. Canvas에 `UI > Toggle`을 만들고 `ShakeOption.cs`를 붙인다. 카메라의 `ScreenShake`와 Toggle을 연결한다.
3. 시험용 버튼의 `On Click`에 `ScreenShake.PlaySmall`을 연결한다.

## 조건

- [ ] 처음 실행하면 켜져 있다.
- [ ] 앱을 다시 켜도 설정이 남는다.
- [ ] 부르는 쪽은 설정을 확인하지 않는다.
- [ ] 흔들림은 점점 약해지고, 끝나면 카메라가 정확히 처음 자리에 있다.
- [ ] 흔들리는 중에 설정을 끄면 바로 멈춘다.

<details class="answer"><summary>힌트 보기</summary>

- 설정 확인은 `Shake` 함수 안 **한 곳**에서만 한다.
- `PlayerPrefs`에는 `bool`이 없다. 1과 0으로 저장한다.
- 남은 시간의 비율을 세기에 곱하면 점점 약해진다.

관련 페이지: [카메라](camera.html), [저장하기](save-data.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`ScreenShake.cs`

```csharp file task43
using UnityEngine;

public class ScreenShake : MonoBehaviour
{
    private const string ShakeKey = "screenShake";

    private Vector3 origin;
    private float duration;
    private float left;
    private float power;

    public bool IsOn { get; private set; }

    private void Awake()
    {
        origin = transform.localPosition;
        IsOn = PlayerPrefs.GetInt(ShakeKey, 1) == 1;
    }

    public void SetOn(bool isOn)
    {
        IsOn = isOn;
        PlayerPrefs.SetInt(ShakeKey, isOn ? 1 : 0);
        PlayerPrefs.Save();
        if (!isOn)
        {
            left = 0f;
            transform.localPosition = origin;
        }
    }

    public void PlaySmall()
    {
        Shake(0.2f, 0.15f);
    }

    public void Shake(float seconds, float strength)
    {
        if (!IsOn || seconds <= 0f)
        {
            return;
        }
        duration = seconds;
        left = seconds;
        power = strength;
    }

    private void LateUpdate()
    {
        if (left <= 0f)
        {
            return;
        }

        left -= Time.deltaTime;
        float rate = Mathf.Max(left / duration, 0f);
        transform.localPosition = origin + (Vector3)(Random.insideUnitCircle * power * rate);
    }
}
```

`ShakeOption.cs`

```csharp file task43
using UnityEngine;
using UnityEngine.UI;

public class ShakeOption : MonoBehaviour
{
    [SerializeField] private ScreenShake shake;
    [SerializeField] private Toggle toggle;

    private void Start()
    {
        toggle.SetIsOnWithoutNotify(shake.IsOn);
        toggle.onValueChanged.AddListener(shake.SetOn);
    }
}
```

마지막 프레임에는 `rate`가 0이라 카메라가 정확히 `origin`에 놓인다.

저장된 값은 `Awake`에서 읽고 화면에는 `Start`에서 보여 준다. 모든 `Awake`가 끝난 뒤라 값이 준비되어 있다.

</details>

## 더 해보기

- 켜고 끄기 대신 0~100% 슬라이더로 세기를 정한다.
- 약한 흔들림이 강한 흔들림을 덮어쓰지 않게 한다. 남은 세기와 비교한다.
- 휴대폰 진동도 같은 방법으로 끌 수 있게 한다. [권한과 휴대폰 기능](app-device.html)
