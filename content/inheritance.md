# 상속과 인터페이스
> 공통 기능을 물려주거나, 같은 방식으로 다룰 수 있게 약속하는 방법.

## 뜻

- **상속**: 다른 클래스의 변수와 함수를 물려받는다. "슬라임은 적이다"처럼 **종류** 관계에 쓴다.
- **인터페이스**: 어떤 함수를 가지고 있다고 약속한다. "상자도 문도 데미지를 받을 수 있다"처럼 **할 수 있는 일**에 쓴다.

지금까지 쓴 `: MonoBehaviour`도 상속이다.

## 상속

```csharp file
using UnityEngine;

public class EnemyBase : MonoBehaviour
{
    [SerializeField] protected float speed = 2f;

    private void Update()
    {
        Move();
    }

    protected virtual void Move()
    {
        transform.position += Vector3.left * speed * Time.deltaTime;
    }
}

public class FlyingEnemy : EnemyBase
{
    protected override void Move()
    {
        base.Move();
        transform.position += Vector3.up * Mathf.Sin(Time.time) * Time.deltaTime;
    }
}
```

| 단어 | 의미 |
|---|---|
| `protected` | 이 클래스와 물려받은 클래스에서만 쓸 수 있다 |
| `virtual` | 물려받은 클래스가 내용을 바꿀 수 있다 |
| `override` | 물려받은 함수의 내용을 바꾼다 |
| `base.Move()` | 원래 내용을 먼저 실행한다 |

Unity에서는 클래스마다 파일을 나누고 파일 이름을 클래스 이름과 맞춘다. 위 예제는 `EnemyBase.cs`와 `FlyingEnemy.cs`로 나눈다.

## 인터페이스

```csharp file
using UnityEngine;

public interface IDamageable
{
    void TakeDamage(int damage);
}

public class WoodBox : MonoBehaviour, IDamageable
{
    public void TakeDamage(int damage)
    {
        Destroy(gameObject);
    }
}

public class Bullet : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.TryGetComponent(out IDamageable target))
        {
            target.TakeDamage(1);
            Destroy(gameObject);
        }
    }
}
```

위 예제도 `IDamageable.cs`, `WoodBox.cs`, `Bullet.cs`로 나눈다.

총알은 닿은 것이 상자인지 적인지 몰라도 된다. **데미지를 받을 수 있는지만** 확인한다. 나중에 문이나 보스를 추가해도 `Bullet`은 고치지 않는다.

`TryGetComponent`는 컴포넌트가 있으면 `target`에 넣고 참을 돌려준다. `out`은 결과를 이 변수에 담아 달라는 뜻이다.

## 무엇을 고를까

| 상황 | 추천 |
|---|---|
| 다른 기능을 덧붙인다 (이동 + 체력) | 스크립트를 나누어 **게임오브젝트에 여러 개 붙인다** |
| 서로 다른 대상을 같은 방식으로 다룬다 | 인터페이스 |
| 거의 같고 일부만 다르다 | 상속 |
| 숫자만 다르다 (속도, 체력) | 프리팹의 Inspector 값이나 [데이터 에셋](scriptable-object.html) |

위에서부터 차례로 고려한다. 상속을 여러 단계로 쌓으면 위쪽 하나를 고칠 때 아래가 모두 영향을 받는다. 한 단계까지만 쓰는 것을 권한다.

## 주의할 점

- 상속은 하나만, 인터페이스는 여러 개를 이어 적을 수 있다.
- 물려받은 클래스에 `Update`를 또 만들면 부모의 `Update` 대신 실행된다. 위처럼 바꿀 부분만 `virtual` 함수로 나눈다.
