# 과제 41: 재사용 대기 시간이 있는 스킬 버튼
> 남은 시간을 그림과 숫자로 보여 준다.

## 만들 것

스킬을 쓰면 버튼이 어두워지고, 어두운 부분이 둥글게 줄어든다. 가운데에 남은 초가 나온다.

## 장면 준비

1. `UI > Button - TextMeshPro`를 만든다. 글자는 지우지 않고 남은 초를 표시하는 데 쓴다.
2. 버튼의 자식으로 같은 크기의 검은 `Image`(투명도 60%)를 만든다. `Raycast Target`을 끈다.
3. 검은 Image에 아무 그림이나 넣고 `Image Type`을 `Filled`, `Fill Method`를 `Radial 360`으로 한다.
4. 자식 순서는 검은 Image가 위, 글자가 아래다. 아래쪽이 앞에 그려진다.
5. 버튼에 `SkillButtonTask.cs`를 붙이고 연결한다.

## 조건

- [ ] 대기 중에는 눌러도 스킬이 나가지 않는다.
- [ ] 남은 시간은 올림한다. 0.3초 남았을 때 `1`이 보인다.
- [ ] 끝나면 숫자가 사라진다.
- [ ] 버튼은 어떤 스킬인지 모른다. `눌려서 쓸 수 있었다`만 알린다.

<details class="answer"><summary>힌트 보기</summary>

- `fillAmount = 남은 시간 / 전체 시간`
- Inspector에서 스킬을 연결하려면 `UnityEvent`를 쓴다.

관련 페이지: [21일: 스킬 시스템](fn-21.html), [체력바와 말풍선](ui-bar.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using TMPro;
using UnityEngine;
using UnityEngine.Events;
using UnityEngine.UI;

public class SkillButtonTask : MonoBehaviour
{
    [SerializeField] private float cooldown = 5f;
    [SerializeField] private Button button;
    [SerializeField] private Image cover;
    [SerializeField] private TMP_Text leftText;
    [SerializeField] private UnityEvent onUsed;

    private float left;
    private int shownSecond = -1;

    private void Awake()
    {
        button.onClick.AddListener(UseSkill);
        ShowLeft();
    }

    private void Update()
    {
        if (left <= 0f)
        {
            return;
        }
        left = Mathf.Max(left - Time.deltaTime, 0f);
        ShowLeft();
    }

    private void UseSkill()
    {
        if (left > 0f)
        {
            return;
        }
        left = cooldown;
        ShowLeft();
        onUsed.Invoke();
    }

    private void ShowLeft()
    {
        cover.fillAmount = left / cooldown;
        button.interactable = left <= 0f;

        int second = Mathf.CeilToInt(left);
        if (second != shownSecond)
        {
            shownSecond = second;
            leftText.text = second > 0 ? second.ToString() : "";
        }
    }
}
```

글자는 초가 바뀔 때만 새로 쓴다. 매 프레임 `ToString`을 하면 쓰고 버리는 글자가 계속 생긴다.

</details>

## 더 해보기

- 마나가 모자라면 버튼을 파랗게 하고 쓸 수 없게 한다.
- 두 번까지 모아 쓸 수 있는 스킬을 만든다. 남은 횟수를 구석에 표시한다.
- 휴대폰에서는 `OnClick`이 손을 뗄 때 실행된다. 바로 반응하게 `IPointerDownHandler`로 바꿔 비교한다.
