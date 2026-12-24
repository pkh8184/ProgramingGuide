# C# 단어 사전
> private, class, void처럼 C#에서 뜻이 정해진 단어.

여기에 있는 단어는 C#이 이미 쓰고 있어서 변수나 함수의 이름으로 쓸 수 없다. 모두 소문자로 적는다.

## 접근 범위

### private
이 클래스 안에서만 쓸 수 있게 한다.

- **쓰는 곳**: 거의 모든 변수, 밖에서 호출할 필요가 없는 함수
- **이유**: 다른 스크립트가 값을 마음대로 바꾸지 못하게 막는다.
- 다른 클래스에서 쓰면 오류 `CS0122`가 난다.

```csharp file
public class PrivateExample
{
    private int hp = 100;      // 이 클래스 안에서만 사용

    private void ResetHp()     // 이 클래스 안에서만 호출
    {
        hp = 100;
    }
}
```

자세한 설명: [접근 제한자](access.html)

### public
다른 클래스에서도 쓸 수 있게 한다.

- **쓰는 곳**: 클래스 자체, 다른 스크립트가 호출해야 하는 함수

```csharp file
public class PublicExample
{
    private int score;

    public void AddScore(int amount)   // 다른 클래스에서 호출 가능
    {
        score += amount;
    }
}
```

자세한 설명: [접근 제한자](access.html)

## 파일과 클래스

### using
다른 네임스페이스의 클래스를 가져다 쓴다.

- **쓰는 곳**: 파일 맨 위. 끝에 `;`를 붙인다.
- 빠뜨리면 오류 `CS0246`이나 `CS0103`이 난다.

```csharp file
using UnityEngine;

public class UsingWord : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("using 덕분에 Debug를 쓸 수 있다");
    }
}
```

자세한 설명: [using](using.html)

### namespace
클래스를 묶는 이름을 만든다.

- **쓰는 곳**: 클래스 이름이 겹치지 않게 할 때. 처음에는 쓰지 않아도 된다.

```csharp file
namespace MyGame
{
    public class Shop
    {
    }
}
```

자세한 설명: [네임스페이스](namespace.html)

### class
변수와 함수를 묶은 클래스를 만든다.

- **쓰는 곳**: 모든 스크립트 파일
- 뒤에 이름을 적고, 중괄호 안에 변수와 함수를 넣는다.

```csharp file
public class Item
{
    public string itemName;
    public int price;
}
```

자세한 설명: [클래스](class.html)

### new
클래스로 새 객체를 만들거나, 위치 같은 값을 새로 만든다.

- `MonoBehaviour`를 물려받은 클래스에는 쓰지 않는다.

```csharp
Vector3 position = new Vector3(1f, 2f, 0f);
List<string> items = new List<string>();
```

## 함수

### void
함수가 돌려주는 결과가 없다는 뜻이다.

- **쓰는 곳**: 함수 이름 앞. 동작만 하고 결과를 알려 줄 필요가 없을 때
- 결과를 돌려주려면 `void` 자리에 `int` 같은 자료형을 적는다.

```csharp file
public class VoidExample
{
    private int hp = 100;

    public void TakeDamage(int damage)   // 결과 없음
    {
        hp -= damage;
    }

    public int GetHp()                   // 정수를 결과로 돌려줌
    {
        return hp;
    }
}
```

자세한 설명: [함수](method.html)

### return
함수를 여기서 끝낸다. 뒤에 값을 적으면 그 값을 결과로 돌려준다.

- `return` 다음 줄은 실행되지 않는다.

```csharp file
using UnityEngine;

public class ReturnWord : MonoBehaviour
{
    private bool isDead;

    private void Attack()
    {
        if (isDead)
        {
            return;              // 죽었으면 여기서 끝
        }
        Debug.Log("공격");       // 살아 있을 때만 실행
    }

    private int Double(int value)
    {
        return value * 2;        // 계산한 값을 돌려줌
    }
}
```

## 자료형

### int
정수를 넣는 자료형.

- **쓰는 곳**: 체력, 점수, 개수

```csharp
int hp = 100;
```

자세한 설명: [자료형](data-type.html)

### float
소수를 넣는 자료형. 소수를 적을 때는 뒤에 `f`를 붙인다.

- **쓰는 곳**: 이동 속도, 시간, 위치

```csharp
float speed = 3.5f;
```

### string
글자를 넣는 자료형. 큰따옴표로 감싼다.

- **쓰는 곳**: 이름, 대사, 화면에 표시할 문구

```csharp
string playerName = "용사";
```

### bool
참 또는 거짓을 넣는 자료형.

- **쓰는 곳**: 죽었는지, 게임이 끝났는지처럼 예 또는 아니요로 답하는 값
- 클래스에 만들고 처음 값을 적지 않으면 `false`다.

```csharp
bool isDead = false;
```

### true
참을 뜻하는 값. `bool`에 넣는다.

```csharp
bool hasKey = true;
```

### false
거짓을 뜻하는 값. `bool`에 넣는다.

```csharp
bool isFinished = false;
```

### char
글자 **하나**를 넣는 자료형. 작은따옴표로 감싼다.

```csharp
char grade = 'S';
```

`string`에서 `word[0]`처럼 하나를 꺼내면 `char`가 된다.

## 조건

### if
소괄호 안의 조건이 참일 때만 중괄호 안을 실행한다.

```csharp
int hp = 0;

if (hp <= 0)
{
    Debug.Log("게임 오버");
}
```

자세한 설명: [조건문](condition.html)

### else
앞의 `if` 조건이 거짓일 때 실행한다. `else if`는 다른 조건을 이어서 확인한다.

```csharp
int coin = 2;

if (coin >= 3)
{
    Debug.Log("구매");
}
else
{
    Debug.Log("코인 부족");
}
```

### switch
값에 따라 실행할 곳을 고른다.

- `case`: 이 값일 때 실행한다.
- `default`: 맞는 값이 없을 때 실행한다.

```csharp
int stage = 2;

switch (stage)
{
    case 1:
        Debug.Log("숲");
        break;
    case 2:
        Debug.Log("동굴");
        break;
    default:
        Debug.Log("없는 스테이지");
        break;
}
```

### case
`switch`에서 각각의 값을 적는다. 값 뒤에 콜론(`:`)을 붙이고, 끝에 `break;`를 적는다.

```csharp
string item = "포션";

switch (item)
{
    case "포션":
        Debug.Log("회복");
        break;
}
```

### default
`switch`에서 맞는 `case`가 없을 때 실행한다. 필요 없으면 생략할 수 있다.

```csharp
int menu = 9;

switch (menu)
{
    default:
        Debug.Log("없는 메뉴");
        break;
}
```

## 반복

### for
정한 횟수만큼 반복한다.

```csharp
for (int i = 0; i < 3; i++)
{
    Debug.Log(i);   // 0, 1, 2
}
```

자세한 설명: [반복문](loop.html)

### while
조건이 참인 동안 반복한다. 조건이 계속 참이면 Unity가 멈춘다.

```csharp
int count = 3;

while (count > 0)
{
    Debug.Log(count);   // 3, 2, 1
    count--;
}
```

### foreach
묶음에 든 것을 처음부터 하나씩 모두 꺼낸다.

```csharp
int[] scores = { 10, 20 };

foreach (int score in scores)
{
    Debug.Log(score);   // 10, 20
}
```

자세한 설명: [배열과 리스트](list.html)

### in
`foreach`에서 어떤 묶음에서 꺼낼지 나타낸다. 왼쪽은 꺼낸 값의 이름, 오른쪽은 묶음이다.

```csharp
string[] items = { "포션", "열쇠" };

foreach (string item in items)
{
    Debug.Log(item);
}
```

### break
반복이나 `switch`를 바로 끝낸다.

```csharp
for (int i = 0; i < 10; i++)
{
    if (i == 2)
    {
        break;
    }
    Debug.Log(i);   // 0, 1
}
```

### continue
이번 차례만 건너뛰고 다음 반복으로 넘어간다.

```csharp
for (int i = 0; i < 3; i++)
{
    if (i == 1)
    {
        continue;
    }
    Debug.Log(i);   // 0, 2
}
```

## 그 밖의 단어

### static
객체를 만들지 않고 클래스 이름으로 바로 쓰게 한다.

- `Debug.Log`, `Mathf.Clamp`, `Random.Range`를 `new` 없이 쓰는 것도 static이기 때문이다.
- 초급에서는 직접 만들 일이 거의 없다.

```csharp file
public class GameRule
{
    public static int GetMaxHp()
    {
        return 100;
    }
}

public class StaticWord : UnityEngine.MonoBehaviour
{
    private void Start()
    {
        UnityEngine.Debug.Log(GameRule.GetMaxHp());   // new 없이 사용
    }
}
```

### yield
코루틴에서 실행을 잠시 멈춘다. `yield return` 뒤에 얼마나 기다릴지 적는다.

```csharp file
using System.Collections;
using UnityEngine;

public class YieldWord : MonoBehaviour
{
    private void Start()
    {
        StartCoroutine(Blink());
    }

    private IEnumerator Blink()
    {
        Debug.Log("켜짐");
        yield return new WaitForSeconds(1f);   // 1초 기다림
        Debug.Log("꺼짐");
    }
}
```

### null
비어 있음을 뜻하는 값. 연결된 게임오브젝트가 없는 상태다.

- 비어 있는 변수의 값이나 함수를 쓰면 `NullReferenceException` 오류가 난다. 위처럼 먼저 확인하면 막을 수 있다.

```csharp
GameObject player = GameObject.FindWithTag("Player");

if (player == null)
{
    Debug.Log("플레이어가 없다");
}
```

## 클래스를 더 다루는 단어

### enum
정해진 선택지로 자료형을 만든다.

### interface
가지고 있어야 할 함수를 약속한다.

### protected
이 클래스와 물려받은 클래스에서만 쓸 수 있게 한다.

### virtual
물려받은 클래스가 이 함수의 내용을 바꿀 수 있게 한다.

### override
물려받은 함수의 내용을 바꾼다.

### base
물려준 쪽 클래스. `base.Move()`는 원래 함수를 실행한다.

### this
이 스크립트 자신.

### get
프로퍼티의 값을 읽는 부분.

### set
프로퍼티의 값을 바꾸는 부분.

### event
함수를 등록해 두고 신호를 보낼 수 있게 한다.

### const
절대 바뀌지 않는 고정값을 만든다. 만들 때 값을 정해야 한다.

### readonly
처음 정한 뒤에는 다른 것으로 바꿔 넣을 수 없게 한다. 리스트라면 안의 내용은 바꿀 수 있다.

### typeof
클래스 자체를 가리킨다. 설정에 어떤 클래스인지 알려 줄 때 쓴다.

### object
모든 자료형을 담을 수 있는 자료형. 꺼내 쓸 때는 원래 자료형으로 바꿔야 한다.

### is
그 자료형이나 인터페이스가 맞는지 확인한다. 뒤에 이름을 적으면 맞을 때 그 변수에 담는다.

```csharp given object:target
if (target is GameObject found)
{
    Debug.Log(found.name);
}
```

## 값을 주고받는 단어

### out
함수가 결과를 이 변수에 담아 돌려준다.

### ref
함수가 이 변수의 값을 직접 읽고 바꿀 수 있게 넘긴다.

### try
오류가 날 수 있는 코드를 실행해 본다.

### catch
`try`에서 오류가 나면 실행한다.

## 문법 페이지에 나온 단어

### var
오른쪽 값을 보고 자료형을 자동으로 정한다. 함수 안에서만 쓴다.

### nameof
이름을 글자로 바꾼다. 이름을 바꾸면 함께 바뀌어 직접 적는 글자보다 안전하다.

```csharp given int:score
Debug.Log(nameof(score));   // score
```

### struct
값으로 다루는 묶음을 만든다. 다른 변수에 넣으면 복사된다.

### long
아주 큰 정수를 담는 자료형. 시각이나 바이트 수에 쓴다.

### double
`float`보다 큰 수와 정밀한 소수를 담는 자료형. 방치형 게임의 골드에 쓴다.

### params
쉼표로 나열한 값을 배열 하나로 받는다. 맨 마지막 매개변수에만 쓴다.

### T {\bT\b}
제네릭에서 아직 정하지 않은 자료형의 이름. 관례로 `T`를 쓴다.

### where
제네릭의 `T`에 넣을 수 있는 자료형을 제한한다.
