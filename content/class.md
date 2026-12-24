# 클래스
> 관련된 변수와 함수를 하나로 묶은 것.

## 뜻

클래스는 **하나의 대상에 필요한 변수와 함수를 묶고 이름을 붙인 것**이다.

지금까지 배운 것과 연결하면 다음과 같다.

| 요소 | 담는 것 | 예시 |
|---|---|---|
| 변수 | 값 하나 | 체력 |
| 함수 | 동작 하나 | 데미지 받기 |
| 클래스 | 변수 여러 개 + 함수 여러 개 | 몬스터 |

## 왜 쓰는가

몬스터가 두 마리일 때 변수만 쓰면 이렇게 된다.

```csharp
string slimeName = "슬라임";
int slimeHp = 30;

string dragonName = "드래곤";
int dragonHp = 500;
```

몬스터가 10마리면 변수가 20개 필요하고, 데미지를 받는 코드도 각각 만들어야 한다. 클래스를 쓰면 "몬스터는 이름과 체력이 있고 데미지를 받는다"를 **한 번만** 적고, 필요한 만큼 만들어 쓴다.

## 작성 방법

```text
public class 이름
{
    변수
    함수
}
```

### 1. 클래스 만들기

```csharp file
using UnityEngine;

public class Monster
{
    public string name;
    public int hp;

    public void TakeDamage(int damage)
    {
        hp -= damage;
        Debug.Log(name + "의 체력: " + hp);
    }
}
```

| 코드 | 의미 |
|---|---|
| `public class Monster` | Monster라는 클래스를 만든다 |
| `public string name;` | 몬스터마다 이름이 있다 |
| `public int hp;` | 몬스터마다 체력이 있다 |
| `public void TakeDamage(...)` | 몬스터는 데미지를 받을 수 있다 |

여기까지는 **몬스터가 무엇인지 정한 것**일 뿐이다. 아직 몬스터는 한 마리도 없다.

### 2. 클래스로 실제 몬스터 만들기

클래스로 만든 실제 데이터를 **객체**라고 한다. `new`를 써서 만든다. Hierarchy에 있는 [게임오브젝트](gameobject.html)도 객체의 한 종류다.

```csharp file
using UnityEngine;

public class Monster
{
    public string name;
    public int hp;

    public void TakeDamage(int damage)
    {
        hp -= damage;
        Debug.Log(name + "의 체력: " + hp);
    }
}

public class ClassExample : MonoBehaviour
{
    private void Start()
    {
        Monster slime = new Monster();
        slime.name = "슬라임";
        slime.hp = 30;

        Monster dragon = new Monster();
        dragon.name = "드래곤";
        dragon.hp = 500;

        slime.TakeDamage(10);    // 슬라임의 체력: 20
        dragon.TakeDamage(10);   // 드래곤의 체력: 490
    }
}
```

이 예제의 파일 이름은 `ClassExample`로 한다. `Monster slime = new Monster();`를 나누면 다음과 같다.

| 코드 | 의미 |
|---|---|
| `Monster` | 자료형. 클래스 이름은 자료형으로 쓸 수 있다 |
| `slime` | 변수 이름 |
| `new Monster()` | Monster 객체를 하나 만든다 |

점(`.`)은 "~의"로 읽는다. `slime.hp`는 slime의 hp, `slime.TakeDamage(10)`은 slime의 TakeDamage를 실행한다는 뜻이다. 두 몬스터는 같은 클래스로 만들었지만 이름과 체력은 따로 가진다.

## Unity에서 쓰는 클래스

Unity 스크립트도 클래스다. 클래스 이름 뒤에 `: MonoBehaviour`가 붙는 점이 다르다.

| | 일반 클래스 | Unity 스크립트 |
|---|---|---|
| 모양 | `class Monster` | `class Player : MonoBehaviour` |
| 만드는 방법 | `new`를 쓴다 | 게임오브젝트에 붙인다 |
| 쓰는 곳 | 데이터를 묶을 때 | 게임오브젝트를 움직일 때 |

처음에는 거의 모든 클래스에 `: MonoBehaviour`를 붙인다. 이것이 무엇인지는 [MonoBehaviour](monobehaviour.html)에서 설명한다.

## 클래스를 나누는 기준

**역할 하나에 클래스 하나**를 만든다. 예시 게임에서는 플레이어의 이동은 `PlayerMove`, 체력은 `PlayerHealth`로 나눈다. 하나에 모두 넣으면 코드가 길어지고, 체력을 고치다가 이동이 망가질 수 있다.

## 주의할 점

- Unity 스크립트는 파일 이름과 클래스 이름을 똑같이 맞춘다.
- 클래스 이름은 대문자로 시작한다.
- 값을 바꾸는 코드는 클래스 바로 아래가 아니라 **함수 안에** 적는다. 클래스 바로 아래에는 변수와 함수를 만드는 코드만 둔다.
- `: MonoBehaviour`가 붙은 클래스는 `new`로 만들지 않는다.

## 직접 해보기

`Monster`에 `public int attack;`을 추가하고, 슬라임은 5, 드래곤은 80을 넣어 출력한다.
