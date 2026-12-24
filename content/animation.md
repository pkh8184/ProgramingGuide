# 애니메이션
> 캐릭터의 대기, 달리기, 공격 동작을 코드로 바꾼다.

## 구성 요소

| 이름 | 역할 |
|---|---|
| Animation Clip | 동작 하나. 예: 달리기 |
| Animator Controller | 어떤 때 어떤 동작으로 바꿀지 정한 것 |
| Animator | 게임오브젝트에 붙여 재생하는 컴포넌트 |

## 만드는 순서

1. 게임오브젝트를 선택하고 **Window > Animation > Animation**을 연다.
2. **Create**를 눌러 `Idle`로 저장하고 그림을 순서대로 끌어다 놓는다. 같은 방법으로 `Run`을 만든다.
3. **Window > Animation > Animator**를 연다.
4. Parameters의 **+**에서 Bool `IsRunning`과 Trigger `Attack`을 만든다.
5. `Idle`을 오른쪽 클릭하고 **Make Transition**으로 `Run`에 연결한다. 조건은 `IsRunning`이 `true`다. 반대 방향은 `false`로 한다.
6. 연결선을 선택해 **Has Exit Time**을 끄고 Transition Duration을 `0`으로 한다. 2D 그림은 바로 바뀌는 편이 자연스럽다.

## 작성 방법

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerAnimation : MonoBehaviour
{
    private static readonly int IsRunning = Animator.StringToHash("IsRunning");
    private static readonly int Attack = Animator.StringToHash("Attack");

    [SerializeField] private Animator animator;
    [SerializeField] private SpriteRenderer sprite;
    [SerializeField] private Rigidbody2D body;

    private void Update()
    {
        float speed = body.linearVelocity.x;

        animator.SetBool(IsRunning, Mathf.Abs(speed) > 0.1f);

        if (speed < -0.1f)
        {
            sprite.flipX = true;
        }
        else if (speed > 0.1f)
        {
            sprite.flipX = false;
        }

        if (Keyboard.current.jKey.wasPressedThisFrame)
        {
            animator.SetTrigger(Attack);
        }
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `SetBool` | 계속 유지되는 상태를 전달한다. 달리는 중 |
| `SetTrigger` | 한 번 일어난 일을 전달한다. 공격 |
| `Animator.StringToHash` | 이름을 숫자로 바꿔 둔다. 철자를 한 곳에서만 적는다 |
| `flipX` | 그림을 좌우로 뒤집는다 |

`Rigidbody2D`의 속도를 읽으므로 [점프와 바닥 확인](jump.html)처럼 `linearVelocity`로 움직이는 캐릭터에 맞는 코드다.

## 방법 비교

| 방법 | 추천 상황 |
|---|---|
| Animator | 캐릭터 동작 |
| [코루틴으로 값 바꾸기](ui-effect.html) | 버튼 커지기, 서서히 나타나기 |

## 주의할 점

- Parameter 이름이 다르면 노란 경고가 나오고 동작이 바뀌지 않는다.
- 공격 판정처럼 특정 장면에 맞춰야 하면 Animation 창에서 **Add Event**로 함수를 연결한다.
