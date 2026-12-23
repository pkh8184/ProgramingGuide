# 클래스
> 관련된 변수와 메서드를 하나로 묶은 설계도.

## 뜻

클래스는 관련된 변수와 메서드를 하나로 묶은 것이다. 클래스는 설계도이고, 이 설계도로 만든 실제 데이터를 **객체**라고 한다. 클래스 하나로 객체를 여러 개 만들 수 있다.

## 주로 쓰는 곳

플레이어, 적, 아이템처럼 **대상 하나마다 클래스 하나**를 만든다. Unity 스크립트 파일도 클래스다.

| 클래스 | 변수 (값) | 메서드 (동작) |
|---|---|---|
| Player | 체력, 속도 | 이동, 공격 |
| Coin | 점수 | 획득됨 |

## 작성 방법

### 일반 클래스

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

- `new Monster()`는 설계도로 객체를 하나 만든다는 뜻이다.
- 점(`.`)은 "~의"라는 뜻이다. `slime.hp`는 slime의 hp다.
- 슬라임과 드래곤은 같은 클래스로 만들었지만 체력을 따로 가진다.

이 예제의 파일 이름은 `ClassExample`로 한다.

### Unity 스크립트 클래스

```csharp file
using UnityEngine;

public class Player : MonoBehaviour
{
    private int hp = 100;

    private void Start()
    {
        Debug.Log("플레이어 체력: " + hp);
    }
}
```

`: MonoBehaviour`는 Unity의 물체에 붙일 수 있는 클래스라는 뜻이다. 이렇게 다른 클래스의 기능을 물려받는 것을 **상속**이라고 한다. `Start`나 `Update`가 자동으로 실행되는 것도 이 덕분이다.

| | 일반 클래스 | Unity 스크립트 |
|---|---|---|
| `: MonoBehaviour` | 없음 | 있음 |
| 만드는 방법 | `new` 사용 | 물체에 붙임 |
| 쓰는 곳 | 데이터 묶음 | 화면 속 물체의 동작 |

## 주의할 점

- MonoBehaviour 클래스는 `new`로 만들지 않는다. 물체에 붙여서 쓴다.
- Unity 스크립트는 파일 이름과 클래스 이름을 똑같이 맞춘다.
- 클래스 이름은 대문자로 시작한다.
- 클래스 하나에 모든 기능을 넣지 않는다. 이동과 체력처럼 역할이 다르면 나눈다.

## 직접 해보기

`Monster`에 `public int attack;`을 추가하고, 슬라임은 5, 드래곤은 80을 넣어 출력한다.
