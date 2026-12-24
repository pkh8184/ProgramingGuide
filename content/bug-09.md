# 버그 9: 코루틴이 두 번 시작됨
> 회복 물약을 연달아 마시면 회복이 겹친다.

## 증상

물약을 마시면 1초마다 10씩 세 번 회복한다. 다시 마시면 **처음부터 새로** 세 번 회복해야 한다. 그런데 두 번 연속으로 마시면 60이 찬다.

## 문제 코드

```csharp file
using System.Collections;
using UnityEngine;

public class PotionHeal : MonoBehaviour
{
    private int hp;

    private void Start()
    {
        DrinkPotion();
        DrinkPotion();
        // 목표: 체력 10, 체력 20, 체력 30
        // 출력: 체력 10, 체력 20, 체력 30, 체력 40, 체력 50, 체력 60
    }

    public void DrinkPotion()
    {
        StartCoroutine(Heal());
    }

    private IEnumerator Heal()
    {
        for (int i = 0; i < 3; i++)
        {
            yield return new WaitForSeconds(1f);
            hp += 10;
            Debug.Log($"체력 {hp}");
        }
    }
}
```

## 확인하는 방법

- Console에서 문구 왼쪽의 시각을 본다. 1초 사이에 두 줄씩 나오면 둘이 함께 돌고 있다.
- `Heal`의 첫 줄에 `Debug.Log("시작");`을 넣고, 끝나기 전에 두 번 나오는지 센다.

<details class="answer"><summary>힌트 보기</summary>

- `StartCoroutine`은 이미 실행 중인지 확인하지 않는다.
- 돌려받은 `Coroutine`을 변수에 보관하면 나중에 그것만 멈출 수 있다.

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`StartCoroutine`을 부른 만큼 따로 실행된다. 실행 중인 것을 보관했다가 멈추고 새로 시작한다.

```csharp file
using System.Collections;
using UnityEngine;

public class PotionHeal : MonoBehaviour
{
    private int hp;
    private Coroutine healing;

    private void Start()
    {
        DrinkPotion();
        DrinkPotion();
        // 출력: 체력 10, 체력 20, 체력 30
    }

    public void DrinkPotion()
    {
        if (healing != null)
        {
            StopCoroutine(healing);
        }
        healing = StartCoroutine(Heal());
    }

    private IEnumerator Heal()
    {
        for (int i = 0; i < 3; i++)
        {
            yield return new WaitForSeconds(1f);
            hp += 10;
            Debug.Log($"체력 {hp}");
        }
        healing = null;
    }
}
```

`StopCoroutine(Heal())`은 멈추지 못한다. 실행 중인 것이 아니라 방금 새로 만든 것을 넘기기 때문이다.

</details>

## 두 번째 요청을 어떻게 다룰까

| 방법 | 코드 | 어울리는 곳 |
|---|---|---|
| 처음부터 다시 | 멈추고 새로 시작 | 회복, 무적 시간, 흔들림 |
| 무시 | `if (healing != null) return;` | 문 열기, 장면 이동, 구매 |
| 겹치게 둠 | 그대로 시작 | 독처럼 쌓이는 효과 |

어느 쪽인지는 코드가 아니라 **게임 규칙**으로 먼저 정한다.

"무시"를 쓸 때는 끝난 뒤 `healing = null`을 꼭 적는다. 빠뜨리면 두 번째부터 영원히 실행되지 않는다.

## 같은 실수가 나는 곳

- `Update`에서 `StartCoroutine`을 부른다. 매 프레임 하나씩 쌓인다.
- 버튼을 빠르게 두 번 누르면 창이 깜빡이거나 장면을 두 번 불러온다.
- 게임오브젝트를 끄면 코루틴도 멈춘다. `healing = null`이 실행되지 않아 다시 켠 뒤 "무시"에 걸린다. `OnDisable`에서도 비운다.
