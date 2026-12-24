# 코루틴
> 중간에 기다렸다가 이어서 실행할 수 있는 함수.

## 뜻

일반 함수는 시작하면 한 번에 끝까지 실행된다. 코루틴은 `yield return`에서 멈췄다가 정한 시간 뒤에 이어서 실행한다. 기다리는 동안 게임은 멈추지 않는다.

## 주로 쓰는 곳

- 3, 2, 1 숫자 세기
- 맞은 뒤 1초 무적
- 화면이 서서히 어두워지기

## 작성 방법

```csharp file
using System.Collections;
using UnityEngine;

public class Invincible : MonoBehaviour
{
    [SerializeField] private SpriteRenderer body;
    [SerializeField] private float seconds = 1f;

    private bool isInvincible;

    public void Hit()
    {
        if (isInvincible)
        {
            return;
        }
        StartCoroutine(Blink());
    }

    private IEnumerator Blink()
    {
        isInvincible = true;
        body.color = new Color(1f, 1f, 1f, 0.4f);

        yield return new WaitForSeconds(seconds);

        body.color = Color.white;
        isInvincible = false;
    }
}
```

| 코드 | 기다리는 시간 |
|---|---|
| `yield return null;` | 다음 프레임까지 |
| `yield return new WaitForSeconds(1f);` | 1초. 게임이 멈추면 함께 멈춘다 |
| `yield return new WaitForSecondsRealtime(1f);` | 1초. 게임이 멈춰도 흐른다 |

## 다른 방법과 비교

| 방법 | 추천 상황 |
|---|---|
| `Update`와 시간 변수 | 계속 반복되는 일. 적 생성, 공격 간격 |
| 코루틴 | 순서가 있는 일. 기다렸다가 다음 단계로 넘어가기 |
| `Destroy(게임오브젝트, 2f)` | 일정 시간 뒤 없애기만 할 때 |

## 주의할 점

- `StartCoroutine`으로 실행한다. `Blink();`로 호출하면 오류 없이 실행되지 않는다.
- 게임오브젝트가 비활성화되거나 없어지면 코루틴도 멈춘다. 위 예제에서 무적 도중에 꺼지면 `isInvincible`이 참으로 남는다.
- 같은 코루틴을 여러 번 시작하면 겹쳐서 실행된다. 위처럼 실행 중인지 확인한다.
