# 조합 1: 체력과 게임 오버
> 변수 + 조건문 + 메서드로 만드는 체력 기능.

## 만들 기능

- 스페이스를 누르면 체력이 1 줄어든다.
- 체력이 0이 되면 게임 오버를 출력한다.
- 게임 오버 뒤에는 더 이상 줄지 않는다.

## 필요한 요소 고르기

| 기능 | 요소 | 코드 |
|---|---|---|
| 체력을 기억한다 | 변수 | `hp` |
| 끝났는지 기억한다 | 변수 | `isDead` |
| 데미지를 받는다 | 메서드 | `TakeDamage` |
| 0이 됐는지 확인한다 | 조건문 | `if (hp <= 0)` |

## 완성 코드

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class HpExample : MonoBehaviour
{
    [SerializeField] private int hp = 3;

    private bool isDead;

    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            TakeDamage(1);
        }
    }

    private void TakeDamage(int damage)
    {
        if (isDead)
        {
            return;
        }

        hp -= damage;
        Debug.Log("남은 체력: " + hp);

        if (hp <= 0)
        {
            isDead = true;
            Debug.Log("게임 오버");
        }
    }
}
```

## 실행 순서

1. 스페이스를 누르면 `Update`가 `TakeDamage(1)`을 호출한다.
2. 이미 죽었으면 `return`으로 메서드를 바로 끝낸다.
3. 체력을 줄이고 출력한다.
4. 0 이하이면 `isDead`를 참으로 바꾸고 게임 오버를 출력한다.

## 생각할 점

`isDead`를 확인하지 않으면 스페이스를 누를 때마다 게임 오버가 다시 출력된다. 게임을 만들 때는 **"이미 끝났는데 또 실행되면 어떻게 되는가"**를 확인하는 습관이 필요하다.

## 직접 해보기

H를 누르면 체력이 1 늘어나는 `Heal`을 추가한다. 최대 체력 3을 넘지 않게 하고, 죽은 뒤에는 회복되지 않게 한다.
