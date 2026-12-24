# 코드 한 줄 읽는 법
> 한 줄을 단어별로 나누어 순서와 뜻을 읽는다.

## 변수 만드는 줄

| `private` | `int` | `hp` | `=` | `100` | `;` |
|---|---|---|---|---|---|
| 접근 범위 | 자료형 | 이름 | 넣기 | 값 | 끝 |

읽는 법: "이 클래스 안에서만 쓰는 정수 `hp`를 만들고 100을 넣는다."

| 자리 | 생략 | 생략하면 |
|---|---|---|
| 접근 범위 | 가능 | `private`이 된다 |
| 자료형 | 불가능 | 오류 |
| 이름 | 불가능 | 오류 |
| `= 값` | 가능 | 클래스 안의 변수는 숫자 0, `false`, `null`이 들어간다 |

함수 안에서 만드는 변수에는 `private`을 쓰지 않는다.

## 설정이 붙은 줄

| `[SerializeField]` | `private` | `float` | `speed` | `= 5f;` |
|---|---|---|---|---|
| 설정 | 접근 범위 | 자료형 | 이름 | 값 |

읽는 법: "Inspector에 보이고, 이 클래스 안에서만 쓰는 소수 `speed`에 5를 넣는다."

## 함수 만드는 줄

| `private` | `void` | `TakeDamage` | `(int` | `damage)` |
|---|---|---|---|---|
| 접근 범위 | 결과 | 이름 | 받을 자료형 | 받을 이름 |

읽는 법: "정수 `damage`를 받고, 돌려주는 결과가 없는 함수 `TakeDamage`를 만든다."

## 함수 실행하는 줄

| `player` | `.` | `TakeDamage` | `(30)` | `;` |
|---|---|---|---|---|
| 누구 | 의 | 함수 | 넣을 값 | 끝 |

읽는 법: "`player`가 가진 `TakeDamage`를 30을 넣어 실행한다." `.`은 "~의"로 읽는다.

자기 클래스의 함수는 앞부분 없이 `TakeDamage(30);`으로 적는다.

## 계산하는 줄

`=`가 있으면 **오른쪽을 먼저** 계산하고 왼쪽에 넣는다.

| `hp` | `=` | `hp - damage;` |
|---|---|---|
| ② 여기에 | 넣는다 | ① 먼저 계산 |

읽는 법: "`hp`에서 `damage`를 뺀 결과를 `hp`에 넣는다."

## 클래스 만드는 줄

| `public` | `class` | `Player` | `:` | `MonoBehaviour` |
|---|---|---|---|---|
| 접근 범위 | 클래스 | 이름 | 물려받기 | 물려줄 클래스 |

읽는 법: "`MonoBehaviour`의 기능을 물려받은 클래스 `Player`를 만든다."

## 긴 줄 읽기

점이 이어지면 **왼쪽부터 하나씩** 읽는다.

```csharp file
using UnityEngine;

public class LongLine : MonoBehaviour
{
    private void Start()
    {
        gameObject.GetComponent<SpriteRenderer>().color = Color.red;
    }
}
```

| 순서 | 부분 | 뜻 |
|---|---|---|
| 1 | `gameObject` | 이 게임오브젝트의 |
| 2 | `.GetComponent<SpriteRenderer>()` | 그림 컴포넌트를 찾아 |
| 3 | `.color` | 그 색에 |
| 4 | `= Color.red` | 빨간색을 넣는다 |

괄호가 겹치면 **안쪽부터** 읽는다. `Debug.Log(Mathf.Max(3, 7));`은 `Mathf.Max(3, 7)`을 먼저 실행한다.

## 관련 페이지

[코드 읽는 법](code-structure.html), [변수](variable.html), [함수](method.html), [연산자](operator.html)
