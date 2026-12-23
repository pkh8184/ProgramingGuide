# UI 움직임
> 서서히 나타나고, 누르면 반응하는 UI를 만든다.

## 서서히 나타나고 사라지기

**Canvas Group**은 자식 UI 전체의 투명도와 입력을 한 번에 조절하는 컴포넌트다.

```csharp file
using System.Collections;
using UnityEngine;

[RequireComponent(typeof(CanvasGroup))]
public class FadePanel : MonoBehaviour
{
    [SerializeField] private float seconds = 0.2f;

    private CanvasGroup group;

    private void Awake()
    {
        group = GetComponent<CanvasGroup>();
    }

    public void Show()
    {
        Play(1f);
    }

    public void Hide()
    {
        Play(0f);
    }

    private void Play(float goal)
    {
        StopAllCoroutines();
        StartCoroutine(Fade(goal));
    }

    private IEnumerator Fade(float goal)
    {
        bool isVisible = goal > 0f;
        group.interactable = isVisible;
        group.blocksRaycasts = isVisible;

        while (!Mathf.Approximately(group.alpha, goal))
        {
            group.alpha = Mathf.MoveTowards(group.alpha, goal, Time.unscaledDeltaTime / seconds);
            yield return null;
        }
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `alpha` | 투명도. 0은 투명, 1은 보임 |
| `interactable` | 버튼을 누를 수 있는지 |
| `blocksRaycasts` | 뒤쪽 클릭을 막는지. 투명해도 켜져 있으면 막는다 |
| `Time.unscaledDeltaTime` | 게임이 멈춰도 흐르는 시간. 일시 정지 창에 필요하다 |

## 누르면 작아지는 버튼

어떤 UI에나 붙여 쓸 수 있는 부품이다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class PressScale : MonoBehaviour, IPointerDownHandler, IPointerUpHandler
{
    [SerializeField] private float pressedScale = 0.94f;
    [SerializeField] private float speed = 12f;

    private float goal = 1f;

    public void OnPointerDown(PointerEventData eventData)
    {
        goal = pressedScale;
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        goal = 1f;
    }

    private void OnDisable()
    {
        goal = 1f;
        transform.localScale = Vector3.one;
    }

    private void Update()
    {
        float next = Mathf.Lerp(transform.localScale.x, goal, speed * Time.unscaledDeltaTime);
        transform.localScale = new Vector3(next, next, 1f);
    }
}
```

`Lerp`는 두 값 사이의 값을 구한다. 여기서는 목표에 가까워질수록 느려져 부드럽게 보인다.

## 방법 비교

| 방법 | 추천 상황 |
|---|---|
| 코루틴이나 `Update` | 한두 가지 움직임 |
| Animator | 여러 요소가 함께 움직이는 복잡한 연출 |
| 트윈 에셋 (DOTween 등) | UI 움직임이 많을 때. 한 줄로 쓴다 |

단순한 UI마다 Animator를 붙이면 Canvas를 계속 다시 계산하게 되어 비효율적이다.

## UX 규칙

- 움직임은 0.1초에서 0.3초 사이로 한다. 길면 기다리는 느낌이 난다.
- 자주 여는 창일수록 짧게 한다.
- 움직이는 동안에도 다음 입력을 막지 않는다.
