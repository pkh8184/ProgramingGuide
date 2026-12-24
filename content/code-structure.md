# 코드 읽는 법
> 스크립트 하나에 적힌 단어와 기호가 각각 무엇인지 한 줄씩 확인한다.

## 전체 모습

모든 Unity 스크립트는 아래와 같은 구조다. 여기서는 외우지 말고 **무엇이 어디에 있는지**만 본다.

```csharp file
using UnityEngine;

public class Player : MonoBehaviour
{
    private int hp = 100;

    private void Start()
    {
        TakeDamage(30);
    }

    private void TakeDamage(int damage)
    {
        hp = hp - damage;
        Debug.Log(hp);
    }
}
```

## 한 줄씩 읽기

| 코드 | 이것은 | 뜻 |
|---|---|---|
| `using UnityEngine;` | [using](using.html) | Unity가 만든 기능을 이 파일에서 쓰겠다 |
| `public class Player` | [클래스](class.html) 만들기 | `Player`라는 이름의 묶음을 만든다 |
| `: MonoBehaviour` | [상속](monobehaviour.html) | 게임오브젝트에 붙일 수 있는 스크립트로 만든다 |
| `{` `}` | [범위](dict-symbol.html) | 클래스나 함수의 시작과 끝이다 |
| `private` | [접근 제한자](access.html) | 이 클래스 안에서만 쓴다 |
| `int hp = 100;` | [변수](variable.html) 만들기 | 체력을 기억한다 |
| `private void Start()` | [함수](method.html) 만들기 | 게임이 시작되면 Unity가 실행한다 |
| `TakeDamage(30);` | 함수 실행하기 | 아래에 만든 함수를 실행하고 30을 전달한다 |
| `private void TakeDamage(int damage)` | 함수 만들기 | 데미지를 받는 동작이다 |
| `hp = hp - damage;` | 계산 | 체력에서 데미지를 뺀다 |
| `Debug.Log(hp);` | 함수 실행하기 | Console 창에 체력을 출력한다 |

실행하면 `70`이 출력된다.

## 무엇이 무엇 안에 있는가

```text
파일 (Player.cs)
└ 클래스 Player            관련된 것을 모은 묶음
   ├ 변수 hp               기억할 값
   ├ 함수 Start            할 일
   └ 함수 TakeDamage       할 일
```

중괄호 `{ }`가 범위를 나타낸다. `{`에서 시작해 짝이 맞는 `}`에서 끝난다. 변수와 함수는 클래스의 중괄호 안에 적는다.

## 모양으로 구분하기

처음 보는 코드도 모양을 보면 무엇인지 알 수 있다.

| 모양 | 이것은 | 예시 |
|---|---|---|
| `이름( )` | 함수 실행 | `TakeDamage(30)` |
| `A.B( )` | A가 가진 함수 B를 실행 | `Debug.Log(hp)` |
| `A.B` | A가 가진 값 B | `transform.position` |
| `이름<자료형>( )` | 다룰 종류를 정해 함수 실행 | `GetComponent<Rigidbody2D>()` |
| `[이름]` | 바로 뒤의 변수에 붙이는 설정 | `[SerializeField]` |
| `" "` | 글자 | `"게임 오버"` |
| `//` | 메모. 실행되지 않는다 | `// 체력` |

## 직접 만든 것과 제공되는 것

코드에 나오는 이름은 두 종류다.

- **제공되는 것**: `Start`, `Debug.Log`, `MonoBehaviour`처럼 C#이나 Unity가 만든 이름. 철자를 그대로 써야 한다.
- **직접 만든 것**: `Player`, `hp`, `TakeDamage`처럼 내가 정한 이름. 바꿔도 된다. 단, 쓰는 곳을 모두 똑같이 바꿔야 한다.

이 가이드는 전체 코드 아래에 **이 코드에 나온 것** 표를 두고 두 종류를 나누어 표시한다. 이름을 누르면 자세한 설명으로 이동한다.
