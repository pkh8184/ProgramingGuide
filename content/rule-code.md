# 코드 작성 규칙
> 나중에 다시 봐도 읽을 수 있게 쓰는 기준.

## 이름 규칙

| 대상 | 규칙 | 예시 |
|---|---|---|
| 클래스, 함수, 프로퍼티 | 대문자로 시작 | `PlayerMove`, `TakeDamage`, `Hp` |
| 변수, 매개변수 | 소문자로 시작 | `moveSpeed`, `damage` |
| 인터페이스 | `I`로 시작 | `IDamageable` |
| 참/거짓 변수 | `is`, `has`, `can`으로 시작 | `isDead`, `hasKey` |
| 함수 | 동작으로 시작 | `OpenDoor`, `ShowHp` |
| 리스트 | 복수형 | `enemies`, `items` |

`_hp`처럼 앞에 밑줄을 붙이는 방식도 많이 쓴다. 어느 쪽이든 되지만 한 프로젝트에서는 하나로 통일한다. 이 가이드는 붙이지 않는다.

## 스크립트 안의 순서

```csharp file
using UnityEngine;

public class ScriptOrder : MonoBehaviour
{
    // 1. 고정값
    private const int MaxLevel = 10;

    // 2. Inspector에서 정하는 값
    [SerializeField] private float speed = 5f;

    // 3. 내부에서만 쓰는 값
    private int level = 1;

    // 4. 밖에서 읽는 값
    public int Level => level;

    // 5. Unity가 호출하는 함수
    private void Update()
    {
        transform.position += Vector3.right * speed * Time.deltaTime;
    }

    // 6. 밖에서 호출하는 함수
    public void LevelUp()
    {
        level = NextLevel();
    }

    // 7. 내부에서만 쓰는 함수
    private int NextLevel()
    {
        return Mathf.Min(level + 1, MaxLevel);
    }
}
```

## 나쁜 예와 좋은 예

### 숫자에 이름을 붙인다

| 나쁜 예 | 좋은 예 |
|---|---|
| `if (score >= 10)` | `if (score >= clearScore)` |

숫자의 뜻을 알 수 있고, 한 곳만 바꾸면 된다.

### 조건이 아니면 먼저 끝낸다

```csharp given int:hp bool:isDead bool:isInvincible
// 나쁜 예: 중괄호가 계속 안으로 들어간다
if (!isDead)
{
    if (!isInvincible)
    {
        hp -= 1;
    }
}

// 좋은 예: 안 되는 경우를 먼저 걸러 낸다
if (isDead || isInvincible)
{
    return;
}
hp -= 1;
```

### 주석에는 이유를 적는다

| 나쁜 예 | 좋은 예 |
|---|---|
| `// 체력에서 1을 뺀다` | `// 가시는 연속으로 닿아서 한 번에 1만 줄인다` |

코드에 보이는 내용은 적지 않는다.

## 규칙 정리

| 규칙 | 기준 |
|---|---|
| 함수 하나는 일 하나 | 화면 한 번에 다 보이지 않으면 나눈다 |
| 같은 코드는 세 번째에 함수로 만든다 | 두 번까지는 그대로 두어도 된다 |
| 변수는 `private`부터 시작한다 | 필요할 때만 공개한다 |
| 상태는 한 곳에만 저장한다 | 체력을 플레이어와 UI가 따로 가지면 어긋난다 |
| UI는 보여 주기만 한다 | 점수 계산을 UI 스크립트에서 하지 않는다 |
| 태그, 장면 이름 같은 글자는 한 곳에 모은다 | 철자 실수를 줄인다 |
