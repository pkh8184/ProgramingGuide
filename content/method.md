# 함수
> 특정한 일을 하는 코드를 묶어 이름을 붙인 것. C#에서는 메서드라고도 부른다.

## 뜻

함수는 특정한 일을 하는 코드를 묶고 이름을 붙인 것이다. 이름을 적으면 묶어 둔 코드가 실행된다. 이것을 **호출**이라고 한다.

- 변수: 게임이 기억하는 **값** (체력)
- 함수: 게임이 하는 **동작** (데미지 받기)

C#의 정식 이름은 **메서드(method)**다. 다른 자료에서 메서드라고 하면 함수와 같은 것으로 읽으면 된다.

## 왜 쓰는가

체력을 줄이는 코드를 다섯 곳에서 쓴다고 하자. 함수가 없으면 같은 코드를 다섯 번 적고, 고칠 때도 다섯 곳을 고쳐야 한다. 함수로 만들면 코드는 한 곳에만 있고 나머지는 이름만 적는다.

## 두 종류

| | 제공되는 함수 | 직접 만드는 함수 |
|---|---|---|
| 만든 쪽 | Unity, C# | 나 |
| 예시 | `Debug.Log`, `Destroy`, `GetComponent` | `TakeDamage`, `Attack` |
| 사용 방법 | 이름을 적어 호출한다 | 먼저 만들고, 이름을 적어 호출한다 |
| 설명 | [함수 사전](dict-object.html)에서 찾는다 | 내가 정한다 |

`Start`와 `Update`는 조금 다르다. **내용은 내가 적고, 호출은 Unity가 한다.** [Start와 Update](lifecycle.html)에서 설명한다.

## 작성 방법

```text
접근제한자 결과의자료형 이름(받을 값)
{
    실행할 코드
}
```

`private void TakeDamage(int damage)`를 나누면 다음과 같다.

| 코드 | 의미 |
|---|---|
| `private` | 이 클래스 안에서만 쓴다. [접근 제한자](access.html)에서 설명한다 |
| `void` | 돌려주는 결과가 없다 |
| `TakeDamage` | 함수 이름. 직접 정한다 |
| `(int damage)` | 실행할 때 정수 하나를 받아 `damage`라고 부른다 |

### 1. 가장 단순한 형태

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

`공격`이 두 번 출력된다. 받을 값이 없으면 소괄호를 비워 둔다.

### 2. 값을 받는 형태

소괄호 안에 받을 값을 적는다. 이것을 **매개변수**라고 한다.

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

`TakeDamage(30)`을 호출하면 `damage`에 30이 들어간 상태로 중괄호 안이 실행된다. 출력은 70, 20이다. 함수는 하나인데 전달하는 값에 따라 결과가 달라진다.

### 3. 결과를 돌려주는 형태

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

`GetDamage(20, 5)`가 실행되고 나면 그 자리가 결과인 15로 바뀐다고 읽으면 된다. 그래서 `int damage = 15;`와 같아진다.

## 실행되는 순서

1. `Start`의 첫 줄부터 실행한다.
2. 함수 호출을 만나면 그 함수로 이동해 끝까지 실행한다.
3. 호출한 자리로 돌아와 다음 줄을 실행한다.

## 주의할 점

- 함수는 만들기만 하면 실행되지 않는다. 어딘가에서 호출해야 한다.
- 호출할 때는 받을 값이 없어도 `( )`를 쓴다.
- 함수 안에서 만든 변수는 그 함수 안에서만 쓸 수 있다. 여러 함수가 함께 쓸 값은 `hp`처럼 함수 밖, 클래스 안에 둔다.
- 함수 안에 다른 함수를 만들지 않는다. 앞 함수의 `}`가 끝난 다음에 만든다.
- 함수 이름은 대문자로 시작한다.

## 직접 해보기

`DamageExample`에 체력을 늘리는 `Heal(int amount)`를 만들고, `Start` 마지막에 `Heal(10);`을 넣는다. 최종 체력은 30이다.

더 연습하려면 [함수 응용 30일](fn-01.html)을 하루에 한 페이지씩 본다.
