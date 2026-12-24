# 게임오브젝트와 컴포넌트
> 게임오브젝트는 Hierarchy에 있는 것 하나하나, 컴포넌트는 거기에 붙이는 기능.

## 뜻

- **게임오브젝트(GameObject)**: **Hierarchy 창에 보이는 이름 하나**가 게임오브젝트 하나다. 플레이어, 적, 카메라, 버튼이 모두 게임오브젝트다.
- **컴포넌트**: 게임오브젝트에 붙이는 기능. 직접 만든 스크립트도 컴포넌트다.

게임오브젝트는 그 자체로는 아무 기능이 없다. 어떤 컴포넌트를 붙이느냐에 따라 역할이 정해진다.

## 객체와 게임오브젝트

게임오브젝트는 객체의 한 종류다. 모든 게임오브젝트는 객체지만, 모든 객체가 게임오브젝트는 아니다.

| 용어 | 뜻 | 예시 | 스크립트 붙이기 |
|---|---|---|---|
| [객체](class.html) (object) | 클래스로 만든 실제 데이터 전부 | `new Monster()`, `new List<int>()` | 불가능 |
| 게임오브젝트 (GameObject) | 객체 중 Hierarchy에 있는 것 | Player, Coin, Main Camera | 가능 |

## 붙인다는 것

**붙인다**는 게임오브젝트에 컴포넌트를 추가한다는 뜻이다. 스크립트는 붙여야 실행된다.

1. Hierarchy에서 게임오브젝트를 선택한다.
2. Project 창의 스크립트를 Inspector로 끌어다 놓는다. **Add Component**를 눌러 이름으로 찾아도 된다.
3. Inspector에 스크립트 이름이 보이면 붙은 것이다.

### 붙지 않을 때

| 원인 | 해결 방법 |
|---|---|
| 클래스 이름 뒤에 `: MonoBehaviour`가 없다 | 붙여서 쓸 스크립트면 추가한다. 아니면 [붙이지 않고 쓴다](monobehaviour.html) |
| Console에 빨간 오류가 있다 | 다른 파일의 오류라도 먼저 모두 고친다 |
| 파일 이름과 클래스 이름이 다르다 | 똑같이 맞춘다 |

## 주로 쓰는 곳

| 컴포넌트 | 기능 |
|---|---|
| Transform | 위치, 회전, 크기. 거의 모든 게임오브젝트에 기본으로 있다 |
| Sprite Renderer | 2D 그림 표시 |
| Rigidbody 2D | 중력과 힘 같은 물리 효과 |
| Circle Collider 2D | 충돌을 감지하는 원 모양 범위 |
| 직접 만든 스크립트 | 원하는 동작 |

플레이어는 보통 `Sprite Renderer + Rigidbody 2D + Collider 2D + 이동 스크립트`로 구성한다.

## 작성 방법

같은 게임오브젝트에 붙은 다른 컴포넌트를 코드에서 쓰려면 `GetComponent`로 가져온다.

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

- 붙어 있지 않은 컴포넌트를 가져와 쓰면 실행 중에 오류가 난다. 게임오브젝트에 컴포넌트가 있는지 Inspector에서 확인한다.
- `GetComponent`는 `Start`에서 한 번만 하고 변수에 넣어 둔다. 매번 찾으면 느려진다.

## 직접 해보기

1. Hierarchy를 오른쪽 클릭하고 **2D Object > Sprites > Circle**을 누른다.
2. `ColorChanger` 스크립트를 만들어 붙이고 실행한다. 원이 빨간색으로 바뀐다.
