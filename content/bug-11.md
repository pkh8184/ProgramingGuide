# 버그 11: 충돌이 일어나지 않는다
> 설정 여덟 가지를 순서대로 확인해 원인을 찾는다.

## 증상

플레이어가 코인 위를 지나가도 코인이 그대로다. 오류도 없고 `닿음`도 출력되지 않는다.

| 게임오브젝트 | 지금 붙어 있는 것 |
|---|---|
| 플레이어 | `Circle Collider 2D`(Is Trigger 끔), 태그 `Player`, 이동 스크립트 |
| 코인 | `Circle Collider 2D`(Is Trigger 켬), `BrokenCoin.cs` |

## 문제 코드

`BrokenCoin.cs`

```csharp file
using UnityEngine;

public class BrokenCoin : MonoBehaviour
{
    private void OnTriggerEnter(Collider other)
    {
        Debug.Log("닿음");
        if (other.CompareTag("Player"))
        {
            Destroy(gameObject);
        }
    }
}
```

문제는 두 곳에 있다. 하나는 코드, 하나는 설정이다.

## 확인하는 방법

조건문보다 앞에 `Debug.Log`를 둔다. 이미 그렇게 되어 있고 아무것도 나오지 않으므로 태그는 아직 볼 필요가 없다.

위에서부터 하나씩 확인한다. 고칠 때마다 다시 실행한다.

| 순서 | 확인할 것 | 맞는 상태 |
|---|---|---|
| 1 | 함수 이름과 매개변수 | `OnTriggerEnter2D(Collider2D other)` |
| 2 | 둘 다 Collider가 있는가 | `2D`가 붙은 Collider끼리 |
| 3 | `Rigidbody 2D` | 둘 중 적어도 하나에 있다 |
| 4 | Is Trigger | Trigger 함수는 하나 이상 켬, Collision 함수는 둘 다 끔 |
| 5 | Body Type | 움직이는 쪽은 Static이 아니다 |
| 6 | Layer | Physics 2D의 충돌 표에서 두 Layer가 켜져 있다 |
| 7 | 크기와 켜짐 | Collider가 켜져 있고 초록 선이 그림과 맞는다 |
| 8 | 태그 | 상대의 태그가 코드의 글자와 같다 |

충돌 표는 `Edit > Project Settings > Physics 2D`의 Layer Collision Matrix에 있다.

<details class="answer"><summary>힌트 보기</summary>

- 1번: 함수 이름 끝에 무엇이 빠졌는가? `Collider`는 3D용이다.
- 3번: 두 게임오브젝트의 표에 `Rigidbody 2D`가 있는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

- **코드**: `OnTriggerEnter`는 3D 충돌용이다. 이름이 맞는 다른 함수라서 오류도 나지 않는다.
- **설정**: 어느 쪽에도 `Rigidbody 2D`가 없다. 플레이어에 붙이고 Gravity Scale을 0으로 한다.

`FixedCoin.cs`

```csharp file
using UnityEngine;

public class FixedCoin : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        Debug.Log("닿음: " + other.name);
        if (other.CompareTag("Player"))
        {
            Destroy(gameObject);
        }
    }
}
```

클래스 이름이 다르므로 코인에서 `BrokenCoin`을 빼고 `FixedCoin`을 붙인다.

</details>

## 같은 실수가 나는 곳

- 빠른 총알이 얇은 벽을 통과한다. `Rigidbody 2D`의 Collision Detection을 `Continuous`로 바꾼다.
- `Kinematic`끼리 부딪히게 하고 `OnCollisionEnter2D`를 기다린다. 한쪽은 `Dynamic`이어야 한다.
- `onTriggerEnter2D`처럼 첫 글자를 소문자로 적는다. Unity가 찾지 못하지만 오류는 없다.
- `Collider`가 자식에게 있고 스크립트가 부모에게 있다. 부모에 `Rigidbody 2D`가 있어야 함께 알림을 받는다.

기본 설정은 [충돌](collision.html)에 있다.
