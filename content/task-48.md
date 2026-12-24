# 과제 48: 순간 이동 문
> 도착하자마자 되돌아가지 않게 한다.

## 만들 것

문 두 개가 서로 이어져 있다. 한쪽에 들어가면 다른 쪽에서 나온다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 문 A, 문 B | `Collider 2D`(Is Trigger), `Portal.cs`. `Exit`에 서로를 연결 |
| 플레이어(태그 `Player`) | `Rigidbody 2D`(Gravity Scale 0), `Collider 2D`, [과제 20](task-20.html)의 `PhysicsMove` |

## 조건

- [ ] 도착한 문에서 **나갔다가 다시 들어가야** 돌아간다.
- [ ] 문 위에 오래 서 있어도 다시 이동하지 않는다.
- [ ] `Exit`을 연결하지 않은 문은 아무 일도 하지 않는다.
- [ ] 이동해도 움직이던 속도가 유지된다.

<details class="answer"><summary>힌트 보기</summary>

- 도착한 곳도 문이라서 `OnTriggerEnter2D`가 또 실행된다. 이것을 한 번 무시해야 한다.
- 보내는 문이 도착할 문에게 "이 콜라이더는 방금 보낸 것"이라고 알려 준다.
- 시간으로 막으면 문 위에 오래 서 있을 때 다시 이동한다. `OnTriggerExit2D`에서 푼다.

관련 페이지: [충돌](collision.html), [조합 3: 스크립트끼리 연결](combo-connect.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class Portal : MonoBehaviour
{
    [SerializeField] private Portal exit;

    private Collider2D arrived;

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (exit == null || other == arrived || !other.CompareTag("Player"))
        {
            return;
        }

        exit.arrived = other;
        other.transform.position = exit.transform.position;
    }

    private void OnTriggerExit2D(Collider2D other)
    {
        if (other == arrived)
        {
            arrived = null;
        }
    }
}
```

`arrived`는 `private`이지만 같은 `Portal` 클래스 안이라 `exit.arrived`에 넣을 수 있다.

위치만 바꾸고 `linearVelocity`는 건드리지 않아 속도가 유지된다.

</details>

## 더 해보기

- 플레이어의 색을 잠깐 바꾸거나 소리를 내서 이동했다는 것을 알린다.
- 한쪽으로만 가는 문을 만든다. 도착점은 문이 아니라 빈 게임오브젝트다.
- [카메라가 따라가는 게임](camera.html)이라면 이동한 순간 카메라도 바로 옮긴다.
