# 기호 사전
> 세미콜론, 중괄호, 점처럼 코드에 쓰는 기호.

## 구분하는 기호

### 세미콜론 ;
명령 하나가 끝났다는 표시.

- 변수 만들기, 계산, 함수 호출 뒤에 붙인다.
- `if`, `for`, 클래스, 함수를 만드는 줄에는 붙이지 않는다.

```csharp
int hp = 100;
Debug.Log(hp);
```

### 중괄호 { }
코드의 범위를 나타낸다. `{`에서 시작해 `}`에서 끝난다. 개수가 맞지 않으면 오류 `CS1513`이 난다.

```csharp
if (true)
{
    Debug.Log("이 범위 안을 실행");
}
```

### 소괄호 ( )
함수에 넣을 값, 조건, 먼저 계산할 부분을 감싼다.

```csharp
Debug.Log("함수에 넣는 값");
int result = (2 + 3) * 4;   // 먼저 계산
```

### 대괄호 [ ]
배열과 리스트의 몇 번째인지 나타낸다. 변수 앞의 `[SerializeField]`처럼 설정을 붙일 때도 쓴다.

```csharp
int[] scores = { 10, 20 };
Debug.Log(scores[0]);   // 10
```

### 꺾쇠괄호 < >
다룰 자료형을 정한다. 숫자 사이에 쓰면 크기 비교다.

```csharp
List<int> scores = new List<int>();                 // 정수를 담는 리스트
Rigidbody2D body = GetComponent<Rigidbody2D>();     // Rigidbody2D를 가져옴
```

### 점 .
"~의"로 읽는다. 앞의 것이 가진 값이나 함수를 쓴다.

```csharp
Debug.Log(transform.position);   // transform의 position
```

### 쉼표 ,
값을 여러 개 넣을 때 나눈다.

```csharp
Vector3 position = new Vector3(1f, 2f, 0f);
```

### 콜론 :
클래스 이름 뒤에서는 기능을 물려받는다는 뜻이다. `case` 뒤에서는 값이 끝났다는 표시다.

```csharp file
using UnityEngine;

public class ColonExample : MonoBehaviour
{
}
```

### 큰따옴표 " "
안에 든 것이 글자임을 나타낸다. 글자 안의 `\n`은 줄을 바꾼다.

```csharp
string message = "첫째 줄\n둘째 줄";
```

### 글자에 변수 넣기 $" "
글자 안의 `{ }`에 변수를 바로 넣는다.

```csharp
int hp = 70;
Debug.Log($"HP {hp}");   // HP 70
```

### 두 빗금 //
그 줄의 뒤쪽을 메모로 만든다. 실행되지 않는다.

```csharp
int hp = 100;   // 플레이어 체력
```

## 넣기와 계산

### 넣기 =
오른쪽 값을 왼쪽 변수에 넣는다. "같다"는 뜻이 아니다.

```csharp
int hp = 100;
hp = 70;
```

### 계산 + - * / %
더하기, 빼기, 곱하기, 나누기, 나머지.

```csharp
Debug.Log(7 + 2);   // 9
Debug.Log(7 - 2);   // 5
Debug.Log(7 * 2);   // 14
Debug.Log(7 / 2);   // 3 (정수끼리 나눔)
Debug.Log(7 % 2);   // 1
```

### 계산해서 넣기 += -=
지금 값에 더하거나 뺀 결과를 다시 넣는다.

```csharp
int score = 10;
score += 5;   // 15
score -= 3;   // 12
```

### 하나 더하고 빼기 ++ --
1을 더하거나 뺀다.

```csharp
int count = 0;
count++;   // 1
count--;   // 0
```

## 비교와 연결

### 같음과 다름 == !=
`==`는 같으면 참, `!=`는 다르면 참이다.

```csharp
int hp = 0;
Debug.Log(hp == 0);   // True
Debug.Log(hp != 0);   // False
```

### 크기 비교 >= <= 등
크거나 작은지 비교한다. `=`가 붙으면 같은 경우도 참이다.

```csharp
int hp = 50;
Debug.Log(hp > 50);    // False
Debug.Log(hp >= 50);   // True
```

### 그리고 &&
양쪽이 모두 참일 때만 참이다.

```csharp
bool hasKey = true;
bool isNearDoor = true;
Debug.Log(hasKey && isNearDoor);   // True
```

### 또는 ||
하나라도 참이면 참이다.

```csharp
bool isLeft = true;
bool isRight = false;
Debug.Log(isLeft || isRight);   // True
```

### 반대 !
참이면 거짓, 거짓이면 참으로 바꾼다.

```csharp
bool isDead = false;
Debug.Log(!isDead);   // True
```

## 짧게 쓰는 기호

### 둘 중 하나 고르기 ? :
조건이 참이면 앞의 값, 거짓이면 뒤의 값이 된다.

```csharp
int hp = 0;
string state = hp > 0 ? "생존" : "쓰러짐";
```

### 비어 있지 않으면 실행 ?.
왼쪽이 비어 있지 않을 때만 뒤를 실행한다. Unity의 물체와 컴포넌트에는 쓰지 않는다.

```csharp given System.Action:onOpen
onOpen?.Invoke();
```

### 비어 있으면 대신 쓰기 ??
왼쪽이 비어 있으면 오른쪽 값을 쓴다.

```csharp given string:savedName
string playerName = savedName ?? "이름 없음";
```

### 짧은 함수 =>
중괄호와 `return`을 생략하고 결과를 바로 적는다.

```csharp file
public class ArrowExample
{
    private int hp = 10;

    public bool IsDead => hp <= 0;
}
```

### 자료형 바꾸기 (자료형)
값 앞에 괄호로 자료형을 적어 다른 자료형으로 바꾼다. 소수를 정수로 바꾸면 소수점 아래가 사라진다.

```csharp
float exact = 3.7f;
int cut = (int)exact;   // 3
```
