# UI 배치
> 화면 크기가 달라져도 무너지지 않게 UI를 배치한다.

## 처음 설정

1. **UI > Canvas**를 만든다.
2. Canvas Scaler를 다음과 같이 바꾼다.

| 항목 | 가로 화면 게임 | 세로 화면 게임 |
|---|---|---|
| UI Scale Mode | Scale With Screen Size | Scale With Screen Size |
| Reference Resolution | 1920 x 1080 | 1080 x 1920 |
| Match | 0.5 | 0.5 |

## 기준 위치 (Anchor)

Anchor는 **부모의 어디를 기준으로 위치를 잡을지** 정한다. Rect Transform 왼쪽 위의 네모 그림을 눌러 고른다.

| UI | 기준 위치 |
|---|---|
| 점수 | 왼쪽 위 |
| 일시 정지 버튼 | 오른쪽 위 |
| 팝업 | 가운데 |
| 이동 버튼 | 왼쪽 아래 |
| 화면 전체를 덮는 배경 | 양쪽으로 늘이기 (stretch) |

모두 가운데를 기준으로 두면 화면 비율이 달라질 때 모서리의 UI가 잘린다. **가장 자주 하는 실수다.**

## 자동 정렬

| 컴포넌트 | 하는 일 |
|---|---|
| Horizontal Layout Group | 자식을 가로로 줄 세운다 |
| Vertical Layout Group | 자식을 세로로 줄 세운다 |
| Grid Layout Group | 자식을 바둑판처럼 놓는다. 인벤토리 |
| Content Size Fitter | 내용에 맞춰 크기를 바꾼다 |

직접 하나씩 위치를 맞추지 않아도 되고, 개수가 바뀌어도 정렬이 유지된다.

## 휴대폰의 안전 영역

카메라 구멍과 아래쪽 홈 막대에 가리지 않는 범위를 **안전 영역**이라고 한다. Canvas 바로 아래에 빈 게임오브젝트를 만들어 화면 전체로 늘이고 다음 스크립트를 붙인 뒤, 모든 UI를 그 안에 넣는다.

```csharp file
using UnityEngine;

[RequireComponent(typeof(RectTransform))]
public class SafeArea : MonoBehaviour
{
    private RectTransform rect;
    private Rect applied;

    private void Awake()
    {
        rect = GetComponent<RectTransform>();
    }

    private void Update()
    {
        if (applied != Screen.safeArea)
        {
            Apply(Screen.safeArea);
        }
    }

    private void Apply(Rect area)
    {
        applied = area;
        rect.anchorMin = new Vector2(area.xMin / Screen.width, area.yMin / Screen.height);
        rect.anchorMax = new Vector2(area.xMax / Screen.width, area.yMax / Screen.height);
        rect.offsetMin = Vector2.zero;
        rect.offsetMax = Vector2.zero;
    }
}
```

`[RequireComponent]`는 필요한 컴포넌트를 자동으로 붙이는 설정이다. 휴대폰을 돌리면 안전 영역이 바뀌므로 달라졌을 때만 다시 적용한다.

## 확인 방법

Game 창을 **Simulator**로 바꾸면 여러 휴대폰 화면으로 볼 수 있다. 적어도 16:9와 20:9 두 비율에서 확인한다.
