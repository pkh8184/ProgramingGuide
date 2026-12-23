# 기본 작성 규칙
> 어떤 코드를 쓰든 항상 지켜야 하는 문법.

## 한눈에 보기

| 규칙 | 맞음 | 틀림 |
|---|---|---|
| 명령 끝에 `;` | `hp = 10;` | `hp = 10` |
| 괄호는 짝을 맞춘다 | `Attack();` | `Attack(;` |
| 대소문자를 구분한다 | `Debug.Log(hp);` | `debug.log(hp);` |
| 글자는 큰따옴표로 감싼다 | `"게임 오버"` | `게임 오버` |
| 소수 뒤에 `f` | `3.5f` | `3.5` |
| 단어 사이는 띄어 쓴다 | `int hp` | `inthp` |

## 세미콜론을 붙이는 곳

`;`는 **명령 하나가 끝났다**는 표시다. 중괄호 `{ }`가 뒤에 오는 줄에는 붙이지 않는다.

| 붙인다 | 붙이지 않는다 |
|---|---|
| 변수 만들기 `int hp = 100;` | 클래스 `public class Player` |
| 값 넣기 `hp = 70;` | 함수 만들기 `private void Attack()` |
| 함수 실행 `Attack();` | 조건 `if (hp <= 0)` |
| 결과 돌려주기 `return hp;` | 반복 `for (int i = 0; i < 3; i++)` |
| `using UnityEngine;` | 설정 `[SerializeField]` |

`for`의 소괄호 안에서는 `;`가 세 부분을 나누는 역할을 한다.

## 괄호의 종류

| 기호 | 쓰는 곳 | 예시 |
|---|---|---|
| `{ }` | 범위 | `if (hp <= 0) { }` |
| `( )` | 함수에 넣는 값, 조건, 계산 순서 | `Attack(10)` |
| `[ ]` | 몇 번째인지, 설정 | `items[0]`, `[SerializeField]` |
| `< >` | 다룰 자료형 | `List<int>` |

여는 괄호를 적으면 **닫는 괄호를 바로 적고** 그 안을 채운다. 짝을 빠뜨리는 실수가 줄어든다.

## 띄어쓰기와 줄바꿈

단어 사이가 아니면 띄어쓰기와 줄바꿈은 결과에 영향을 주지 않는다. 아래 두 코드는 같다.

```csharp
int hp = 100;
if (hp > 50) { Debug.Log("건강함"); }
```

```csharp
int hp = 100;
if (hp > 50)
{
    Debug.Log("건강함");
}
```

두 번째처럼 쓴다. 어디서 시작하고 끝나는지 바로 보인다.

## 들여쓰기

중괄호 안으로 들어갈 때마다 **네 칸** 띄운다. Tab 키를 한 번 누르면 된다.

```csharp file
using UnityEngine;

public class IndentExample : MonoBehaviour
{
    private int hp = 100;          // 클래스 안: 네 칸

    private void Start()
    {
        if (hp > 0)                // 함수 안: 여덟 칸
        {
            Debug.Log("살아 있음");  // if 안: 열두 칸
        }
    }
}
```

Visual Studio에서는 **Ctrl+K, Ctrl+D**를 차례로 누르면 파일 전체가 자동으로 정리된다.

## 주석

주석은 실행되지 않는 메모다.

```csharp
// 한 줄 메모
int hp = 100;   // 코드 뒤에도 적을 수 있다

/* 여러 줄에
   걸친 메모 */
```

## 실행되는 순서

함수 안의 코드는 **위에서 아래로 한 줄씩** 실행된다.

```csharp
int hp = 100;
hp = hp - 30;
Debug.Log(hp);   // 70
hp = hp - 30;    // 위의 출력에는 영향을 주지 않는다
```

## 관련 페이지

[코드 한 줄 읽는 법](syntax-line.html), [기호 사전](dict-symbol.html), [틀린 문법 고치기](syntax-fix.html)
