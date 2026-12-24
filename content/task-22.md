# 과제 22: 부드럽게 줄어드는 체력바
> 체력을 숫자, 길이, 색으로 보여 준다.

## 만들 것

스페이스를 누르면 체력이 15 줄고, 체력바가 부드럽게 따라간다.

## 장면 준비

1. `UI > Image`를 만들고 그림을 넣는다. `Image Type`을 `Filled`, `Fill Method`를 `Horizontal`로 한다.
2. 그 위에 `UI > Text - TextMeshPro`를 놓는다.
3. 빈 게임오브젝트에 `HpBarTask.cs`를 붙이고 둘을 연결한다.

`Source Image`가 비어 있으면 `Image Type`이 보이지 않는다.

## 조건

- [ ] 글자는 `85/100`처럼 바로 바뀐다.
- [ ] 바는 0.5초쯤 걸려 부드럽게 줄어든다.
- [ ] 30% 이하이면 바가 빨간색이다.
- [ ] 체력은 0보다 작아지지 않는다.

<details class="answer"><summary>힌트 보기</summary>

- 목표 비율과 지금 `fillAmount`를 나눠 생각한다. 매 프레임 목표에 조금씩 다가간다.
- `Mathf.MoveTowards(지금, 목표, 빠르기 * Time.deltaTime)`을 쓴다.

관련 페이지: [체력바와 말풍선](ui-bar.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using TMPro;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UI;

public class HpBarTask : MonoBehaviour
{
    [SerializeField] private Image bar;
    [SerializeField] private TMP_Text label;
    [SerializeField] private int maxHp = 100;
    [SerializeField] private float barSpeed = 0.3f;

    private int hp;

    private void Start()
    {
        hp = maxHp;
        bar.fillAmount = 1f;
        ShowHp();
    }

    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            hp = Mathf.Max(hp - 15, 0);
            ShowHp();
        }

        bar.fillAmount = Mathf.MoveTowards(bar.fillAmount, GetRate(), barSpeed * Time.deltaTime);
    }

    private void ShowHp()
    {
        label.text = $"{hp}/{maxHp}";
        bar.color = GetRate() <= 0.3f ? Color.red : Color.white;
    }

    private float GetRate()
    {
        return (float)hp / maxHp;
    }
}
```

15가 줄면 비율은 0.15다. 1초에 0.3씩 움직이므로 0.5초가 걸린다.

</details>

## 더 해보기

- 뒤에 노란 바를 하나 더 놓는다. 앞의 바는 바로 줄고 뒤의 바만 천천히 따라오게 한다.
