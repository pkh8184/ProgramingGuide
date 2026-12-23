# 접근 제한자
> 변수나 메서드를 어디까지 쓸 수 있게 할지 정하는 것.

## 뜻

접근 제한자는 다른 클래스가 이 변수나 메서드를 쓸 수 있는지 정한다.

| 이름 | 의미 |
|---|---|
| `private` | 이 클래스 안에서만 쓸 수 있다 |
| `public` | 다른 클래스에서도 쓸 수 있다 |

## 주로 쓰는 곳

모든 변수와 메서드 앞에 붙인다. **기본은 `private`로 두고, 다른 클래스가 꼭 써야 하는 것만 `public`으로 바꾼다.**

체력이 `public`이면 어느 스크립트에서나 값을 바꿀 수 있다. 체력이 이상하게 줄어도 원인을 찾기 어렵다. `private`로 두면 이 클래스만 확인하면 된다.

## 작성 방법

```csharp file
using UnityEngine;

public class Hero : MonoBehaviour
{
    private int hp = 100;               // 밖에서 직접 바꿀 수 없다

    public void TakeDamage(int damage)  // 밖에서 호출할 수 있다
    {
        hp -= damage;

        if (hp < 0)
        {
            hp = 0;
        }
    }
}
```

다른 스크립트는 체력을 직접 바꾸지 못하고 `TakeDamage`를 호출해야 한다. 그래서 체력이 0보다 작아지지 않는다는 규칙이 항상 지켜진다.

## 주의할 점

- `private`인 것을 다른 클래스에서 쓰면 오류 `CS0122`가 난다.
- 아무것도 쓰지 않은 변수와 메서드는 `private`로 처리된다. 읽기 쉽도록 직접 적는 편이 좋다.
- Inspector에서 값을 조절하려고 `public`으로 바꿀 필요는 없다. [SerializeField](inspector.html)를 쓴다.

## 직접 해보기

[클래스](class.html) 예제에서 `Monster`의 `hp`를 `private`로 바꾼다. `slime.hp = 30;` 줄에서 오류가 나는 것을 확인하고 되돌린다.
