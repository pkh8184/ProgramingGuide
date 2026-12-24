# 체력바와 말풍선
> 값을 막대로 표시하고, 캐릭터 머리 위에 UI를 띄운다.

## 체력바

1. 배경 Image를 만들고 그 안에 Image `Fill`을 만든다.
2. `Fill`에 그림(Source Image)을 넣는다. 비어 있으면 다음 항목이 보이지 않는다.
3. Image Type을 **Filled**, Fill Method를 **Horizontal**로 바꾼다.

```csharp file
using UnityEngine;
using UnityEngine.UI;

public class SmoothBar : MonoBehaviour
{
    [SerializeField] private Image fill;
    [SerializeField] private Gradient colors;
    [SerializeField] private float speed = 2f;

    private float goal = 1f;

    public void Show(int current, int max)
    {
        goal = max > 0 ? (float)current / max : 0f;
    }

    private void Update()
    {
        fill.fillAmount = Mathf.MoveTowards(fill.fillAmount, goal, speed * Time.deltaTime);
        fill.color = colors.Evaluate(fill.fillAmount);
    }
}
```

- `(float)current`는 정수를 소수로 바꾼다. 없으면 `50 / 100`이 0이 되어 막대가 비어 보인다.
- `Gradient`는 색이 변하는 띠다. Inspector에서 왼쪽을 빨강, 오른쪽을 초록으로 정한다.
- 바로 바뀌지 않고 서서히 줄어들어 얼마나 다쳤는지 보인다.

[이벤트](event.html)와 연결하면 체력이 바뀔 때만 `Show`가 실행된다.

## 머리 위에 띄우기

| 방법 | 장점 | 추천 상황 |
|---|---|---|
| World Space Canvas | 게임오브젝트의 자식으로 넣으면 끝난다 | 적이 몇 마리일 때 |
| 화면 UI를 따라 움직이기 | 크기가 일정하고 다른 UI와 함께 관리한다 | 이름표, 말풍선, 적이 많을 때 |

```csharp file
using UnityEngine;

public class FollowLabel : MonoBehaviour
{
    [SerializeField] private Transform target;
    [SerializeField] private Vector3 offset = new Vector3(0f, 1f, 0f);

    private Camera mainCamera;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    private void LateUpdate()
    {
        transform.position = mainCamera.WorldToScreenPoint(target.position + offset);
    }
}
```

이 코드는 Canvas의 Render Mode가 **Screen Space - Overlay**일 때 맞다. `WorldToScreenPoint`는 게임 위치를 화면 위치로 바꾼다.

## 주의할 점

막대는 색만으로 상태를 나타내지 않는다. 색을 구분하기 어려운 사람도 있으므로 길이나 숫자를 함께 보여 준다.
