# 문법 한눈에 보기
> 자주 쓰는 형식을 모은 표. 복사해서 이름과 값만 바꾼다.

## 변수

```text
자료형 이름 = 값;
```

```csharp
int hp = 100;
float speed = 5.5f;
string playerName = "용사";
bool isDead = false;
var score = 0;                       // 오른쪽을 보고 자료형을 정한다
```

[변수](variable.html), [자료형](data-type.html)

## 묶음

```text
자료형[] 이름 = new 자료형[개수];
List<자료형> 이름 = new List<자료형>();
```

```csharp
int[] scores = { 10, 20, 30 };
int[] empty = new int[5];
List<string> items = new List<string>();
items.Add("물약");
Debug.Log(scores[0] + items[0]);     // 첫 번째는 0번
```

[배열과 리스트](list.html)

## 조건

```text
if (조건) { 참일 때 } else if (다른 조건) { } else { 모두 아닐 때 }
```

```csharp given int:hp
if (hp <= 0)
{
    Debug.Log("쓰러짐");
}
else if (hp < 30)
{
    Debug.Log("위험");
}
else
{
    Debug.Log("정상");
}
```

값 하나를 여러 경우와 비교할 때는 `switch`를 쓴다.

```csharp given int:level
switch (level)
{
    case 1:
        Debug.Log("초급");
        break;
    case 2:
        Debug.Log("중급");
        break;
    default:
        Debug.Log("고급");
        break;
}
```

둘 중 하나를 고를 때는 한 줄로 쓴다.

```csharp given int:hp
string state = hp > 0 ? "생존" : "사망";
```

[조건문](condition.html)

## 반복

```text
for (시작; 계속할 조건; 한 번 끝날 때마다)
foreach (자료형 이름 in 묶음)
while (계속할 조건)
```

```csharp given List<string>:items
for (int i = 0; i < 3; i++)
{
    Debug.Log(i);                    // 0, 1, 2
}

foreach (string item in items)
{
    Debug.Log(item);
}

int count = 3;
while (count > 0)
{
    count--;
}
```

[반복문](loop.html)

## 함수

```text
접근범위 결과자료형 이름(자료형 받을값) { }
```

```csharp file
using UnityEngine;

public class MethodSheet : MonoBehaviour
{
    // 받는 값도 결과도 없음
    private void Attack()
    {
        Debug.Log("공격");
    }

    // 받는 값이 있음
    private void Heal(int amount)
    {
        Debug.Log(amount);
    }

    // 결과가 있음
    private int Add(int a, int b)
    {
        return a + b;
    }

    // 한 줄로 쓰기
    private int Double(int number) => number * 2;

    // 값을 넣지 않으면 1을 쓴다
    private void Jump(int power = 1)
    {
        Debug.Log(power);
    }

    private void Start()
    {
        Attack();
        Heal(10);
        int sum = Add(3, 4);
        Debug.Log(Double(sum));      // 14
        Jump();                      // 1
        Jump(5);                     // 5
    }
}
```

[함수](method.html)

## 클래스

```text
접근범위 class 이름 : 물려받을클래스 { }
```

```csharp file
using UnityEngine;

public class Monster
{
    public int hp;

    // 만들 때 실행되는 함수(생성자). 클래스와 이름이 같다
    public Monster(int startHp)
    {
        hp = startHp;
    }
}

public class ClassSheet : MonoBehaviour
{
    private void Start()
    {
        Monster slime = new Monster(30);
        Debug.Log(slime.hp);
    }
}
```

`MonoBehaviour`를 물려받은 클래스는 `new`로 만들지 않고 게임오브젝트에 붙인다. [클래스](class.html)

## 프로퍼티와 enum

```csharp file
using UnityEngine;

public enum Job { Warrior, Mage }

public class PropertySheet : MonoBehaviour
{
    private int hp = 100;

    public int Hp => hp;                        // 읽기만
    public Job Job { get; private set; }        // 밖에서는 읽기만, 안에서는 바꾸기도

    private void Start()
    {
        Job = Job.Mage;
        Debug.Log(Hp + " " + Job);
    }
}
```

[프로퍼티](property.html), [enum](enum.html)

## 글자

```csharp given string:playerName int:hp float:time
string a = playerName + "의 체력 " + hp;    // 더하기
string b = $"{playerName}의 체력 {hp}";     // 안에 넣기
string c = $"{time:F1}초";                  // 소수 첫째 자리까지
string d = "첫 줄\n둘째 줄";                 // 줄바꿈
```

## 비어 있는지 확인

```csharp given GameObject:target
if (target != null)
{
    target.SetActive(false);
}
```

게임오브젝트와 컴포넌트에는 `?.`와 `??`를 쓰지 않는다. 없앤 것을 비어 있다고 판단하지 못한다. [Dictionary와 null](dictionary-null.html)

## 스크립트 기본 틀

```csharp file
using UnityEngine;

public class ScriptTemplate : MonoBehaviour
{
    [SerializeField] private float speed = 5f;

    private void Start()
    {
        // 시작할 때 한 번
    }

    private void Update()
    {
        // 매 프레임
    }
}
```
