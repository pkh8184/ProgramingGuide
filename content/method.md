# 메서드
> 여러 줄의 코드를 묶어 이름을 붙인 것. 함수라고도 부른다.

## 뜻

메서드는 특정한 일을 하는 코드를 묶고 이름을 붙인 것이다. 이름을 적으면 묶어 둔 코드가 실행된다. 이것을 **호출**이라고 한다.

## 주로 쓰는 곳

공격, 점프, 데미지 받기처럼 **동작 하나**를 메서드 하나로 만든다. 같은 코드를 여러 번 쓰지 않아도 되고, 고칠 때도 한 곳만 고치면 된다.

- 변수: 게임이 기억하는 **값** (체력)
- 메서드: 게임이 하는 **동작** (데미지 받기)

## 작성 방법

```text
결과의자료형 이름(받을 데이터)
{
    실행할 코드
}
```

### 가장 단순한 형태

```csharp file
using UnityEngine;

public class MethodExample : MonoBehaviour
{
    private void Start()
    {
        Attack();   // 호출
        Attack();
    }

    private void Attack()   // 만들기
    {
        Debug.Log("공격");
    }
}
```

`공격`이 두 번 출력된다. `void`는 돌려주는 결과가 없다는 뜻이다. `private`는 [접근 제한자](access.html)에서 설명한다.

### 데이터를 받는 형태

소괄호 안에 받을 데이터를 적는다. 이것을 **매개변수**라고 한다.

```csharp file
using UnityEngine;

public class DamageExample : MonoBehaviour
{
    private int hp = 100;

    private void Start()
    {
        TakeDamage(30);
        TakeDamage(50);
    }

    private void TakeDamage(int damage)
    {
        hp -= damage;
        Debug.Log("남은 체력: " + hp);
    }
}
```

`TakeDamage(30)`을 호출하면 `damage`에 30이 들어간다. 출력은 70, 20이다.

### 결과를 돌려주는 형태

`void` 자리에 결과의 자료형을 적고, `return`으로 값을 돌려준다.

```csharp file
using UnityEngine;

public class ReturnExample : MonoBehaviour
{
    private void Start()
    {
        int damage = GetDamage(20, 5);
        Debug.Log(damage);   // 15
    }

    private int GetDamage(int attack, int defense)
    {
        return attack - defense;
    }
}
```

## 주의할 점

- 메서드는 만들기만 하면 실행되지 않는다. 어딘가에서 호출해야 한다. `Start`처럼 Unity가 대신 호출하는 메서드는 예외다.
- 호출할 때는 받을 데이터가 없어도 `( )`를 쓴다.
- 메서드 안에서 만든 변수는 그 메서드 안에서만 쓸 수 있다. 여러 메서드가 함께 쓸 값은 `hp`처럼 메서드 밖, 클래스 안에 둔다.
- 메서드 이름은 대문자로 시작한다.

## 직접 해보기

`DamageExample`에 체력을 늘리는 `Heal(int amount)`를 만들고, `Start` 마지막에 `Heal(10);`을 넣는다. 최종 체력은 30이다.
