# enum (상태 구분)
> 정해진 선택지에 이름을 붙여 만든 자료형.

## 뜻

`enum`은 고를 수 있는 값의 목록을 직접 정하는 자료형이다. 변수에는 목록에 있는 것만 넣을 수 있다.

## 주로 쓰는 곳

- 게임 상태: 준비, 진행 중, 일시 정지, 끝
- 적의 상태: 대기, 추적, 공격
- 아이템 종류, 난이도

## 작성 방법

```csharp file
using UnityEngine;

public enum EnemyState
{
    Idle,
    Chase,
    Attack
}

public class EnemyBrain : MonoBehaviour
{
    [SerializeField] private Transform target;

    private EnemyState state = EnemyState.Idle;

    private void Update()
    {
        float distance = Vector3.Distance(transform.position, target.position);

        if (distance < 1f)
        {
            state = EnemyState.Attack;
        }
        else if (distance < 5f)
        {
            state = EnemyState.Chase;
        }
        else
        {
            state = EnemyState.Idle;
        }

        switch (state)
        {
            case EnemyState.Idle:
                break;
            case EnemyState.Chase:
                transform.position = Vector3.MoveTowards(
                    transform.position, target.position, 2f * Time.deltaTime);
                break;
            case EnemyState.Attack:
                Debug.Log("공격");
                break;
        }
    }
}
```

앞부분은 **상태를 정하고**, 뒷부분은 **상태에 맞는 행동을 한다.** 둘을 나누면 상태가 늘어도 정리하기 쉽다. 이런 구조를 상태 머신이라고 한다.

## 다른 방법과 비교

| 방법 | 문제점 |
|---|---|
| `string state = "Chase"` | 철자를 틀려도 오류가 나지 않는다 |
| `int state = 1` | 1이 무엇인지 알 수 없다 |
| `bool isChasing, isAttacking` | 둘 다 참인 잘못된 상태가 생길 수 있다 |
| `enum` | 철자를 틀리면 바로 오류가 나고, 항상 하나의 상태만 가진다 |

## 주의할 점

- 이미 쓰고 있는 enum의 **중간에 항목을 넣지 않는다.** Inspector에는 순서 번호로 저장되므로 기존 설정이 다른 항목으로 바뀐다. 새 항목은 맨 뒤에 추가한다.
- `[SerializeField]`를 붙이면 Inspector에 선택 목록으로 표시된다.

## 직접 해보기

체력이 적을 때 도망가는 `Flee`를 맨 뒤에 추가해 본다.
