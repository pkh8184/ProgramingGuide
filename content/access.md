# 접근 제한자 (private, public)
> 변수나 함수를 어디까지 쓸 수 있게 할지 정하는 것.

## 뜻

변수나 함수의 맨 앞에 적어, 다른 클래스가 쓸 수 있는지 정한다.

| 단어 | 의미 |
|---|---|
| `private` | 비공개. 이 클래스 안에서만 쓸 수 있다 |
| `public` | 공개. 다른 클래스에서도 쓸 수 있다 |

## 왜 쓰는가

체력이 `public`이면 모든 스크립트가 값을 바꿀 수 있다. 체력이 이상하게 줄었을 때 프로젝트 전체를 뒤져야 한다. `private`이면 이 클래스 안에서만 바뀌므로 파일 하나만 확인하면 된다.

그래서 **기본은 `private`로 두고, 다른 클래스가 꼭 써야 하는 것만 `public`으로 바꾼다.**

## 작성 방법

```text
private 자료형 변수이름;
public 결과의자료형 함수이름( )
```

```csharp file access
using UnityEngine;

public class Hero : MonoBehaviour
{
    private int hp = 100;               // 비공개: 밖에서 바꿀 수 없다

    public void TakeDamage(int damage)  // 공개: 밖에서 호출할 수 있다
    {
        hp -= damage;

        if (hp < 0)
        {
            hp = 0;
        }

        Debug.Log("남은 체력: " + hp);
    }
}
```

다른 클래스에서 쓰는 모습이다.

```csharp file access
using UnityEngine;

public class Trap : MonoBehaviour
{
    [SerializeField] private Hero hero;

    private void Start()
    {
        hero.TakeDamage(10);   // 가능: public 함수
        // hero.hp = 0;        // 불가능: private 변수라서 오류 CS0122
    }
}
```

`Trap`은 체력을 직접 바꾸지 못하고 `TakeDamage`를 호출해야 한다. 그래서 체력이 0보다 작아지지 않는다는 규칙이 항상 지켜진다.

## Inspector에 보이는지와의 관계

접근 제한자와 `[SerializeField]`는 다른 것이다. 함께 비교하면 다음과 같다.

| 작성 | 다른 클래스에서 사용 | Inspector에 표시 |
|---|---|---|
| `private float speed;` | 불가능 | 안 보임 |
| `[SerializeField] private float speed;` | 불가능 | 보임 |
| `public float speed;` | 가능 | 보임 |

### 무엇을 고를까

1. 이 스크립트 안에서만 쓴다: `private`
2. Inspector에서 값을 정하거나 게임오브젝트를 연결한다: `[SerializeField] private`
3. 다른 스크립트가 호출해야 하는 함수다: `public`

[SerializeField](inspector.html)는 Inspector 연결 페이지에서 설명한다.

## 주의할 점

- `private`인 것을 다른 클래스에서 쓰면 오류 `CS0122`가 난다.
- 클래스 안의 변수와 함수에 아무것도 적지 않으면 `private`로 처리된다. 읽기 쉽도록 직접 적는다.
- **함수 안에서 만든 변수에는 적지 않는다.** 함수 안의 변수는 원래 그 함수에서만 쓸 수 있다.

## 직접 해보기

[클래스](class.html) 예제에서 `Monster`의 `hp`를 `private`로 바꾼다. `slime.hp = 30;` 줄에서 오류가 나는 것을 확인하고 되돌린다.
