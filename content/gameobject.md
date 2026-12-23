# 게임오브젝트와 컴포넌트
> 게임오브젝트는 장면에 있는 물체, 컴포넌트는 물체에 붙이는 기능.

## 뜻

- **게임오브젝트**: 장면에 있는 모든 물체. 플레이어, 적, 카메라가 모두 게임오브젝트다.
- **컴포넌트**: 게임오브젝트에 붙이는 기능. 직접 만든 스크립트도 컴포넌트다.

게임오브젝트는 그 자체로는 아무 기능이 없다. 어떤 컴포넌트를 붙이느냐에 따라 역할이 정해진다.

## 주로 쓰는 곳

| 컴포넌트 | 기능 |
|---|---|
| Transform | 위치, 회전, 크기. 거의 모든 물체에 기본으로 있다 |
| Sprite Renderer | 2D 그림 표시 |
| Rigidbody 2D | 중력과 힘 같은 물리 효과 |
| Circle Collider 2D | 충돌을 감지하는 원 모양 범위 |
| 직접 만든 스크립트 | 원하는 동작 |

플레이어는 보통 `Sprite Renderer + Rigidbody 2D + Collider 2D + 이동 스크립트`로 구성한다.

## 작성 방법

같은 물체에 붙은 다른 컴포넌트를 코드에서 쓰려면 `GetComponent`로 가져온다.

```csharp file
using UnityEngine;

public class ColorChanger : MonoBehaviour
{
    private SpriteRenderer spriteRenderer;

    private void Start()
    {
        spriteRenderer = GetComponent<SpriteRenderer>();
        spriteRenderer.color = Color.red;
    }
}
```

`< >` 안에 가져올 컴포넌트의 이름을 적는다. Transform은 자주 쓰기 때문에 `transform`으로 바로 쓸 수 있다.

## 주의할 점

- 붙어 있지 않은 컴포넌트를 가져와 쓰면 실행 중에 오류가 난다. 물체에 컴포넌트가 있는지 Inspector에서 확인한다.
- `GetComponent`는 `Start`에서 한 번만 하고 변수에 넣어 둔다. 매번 찾으면 느려진다.

## 직접 해보기

1. Hierarchy를 오른쪽 클릭하고 **2D Object > Sprites > Circle**을 누른다.
2. `ColorChanger` 스크립트를 만들어 붙이고 실행한다. 원이 빨간색으로 바뀐다.
