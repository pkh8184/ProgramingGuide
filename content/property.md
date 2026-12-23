# 프로퍼티 (읽기 전용 공개)
> 밖에서 값을 읽을 수만 있게 하거나, 바꿀 때 규칙을 적용하는 방법.

## 뜻

프로퍼티는 변수처럼 쓰지만 **읽기와 쓰기 권한을 따로 정할 수 있는 것**이다. `get`은 읽기, `set`은 쓰기다.

## 주로 쓰는 곳

체력바가 플레이어의 체력을 읽어야 하지만 바꾸면 안 될 때처럼, **보여 주되 수정은 막을 값**에 쓴다.

## 작성 방법

```text
public 자료형 이름 { get; private set; }
```

```csharp file
using UnityEngine;

public class UnitHealth : MonoBehaviour
{
    [SerializeField] private int maxHp = 100;

    public int Hp { get; private set; }

    public bool IsDead
    {
        get { return Hp <= 0; }
    }

    private void Start()
    {
        Hp = maxHp;
    }

    public void TakeDamage(int damage)
    {
        Hp = Mathf.Clamp(Hp - damage, 0, maxHp);
        Debug.Log("체력 " + Hp + ", 쓰러짐: " + IsDead);
    }
}
```

- `Hp`는 다른 클래스에서 읽을 수 있지만 바꿀 수는 없다.
- `IsDead`는 값을 저장하지 않는다. 읽을 때마다 체력을 보고 계산한다. 체력과 어긋날 일이 없다.

`IsDead`는 줄여서 `public bool IsDead => Hp <= 0;`으로도 쓴다. `=>`는 "이 결과를 돌려준다"는 뜻이다.

## 무엇을 고를까

| 상황 | 방법 |
|---|---|
| 이 클래스에서만 쓴다 | `private` 변수 |
| Inspector에서 정한다 | `[SerializeField] private` 변수 |
| 다른 클래스가 읽기만 한다 | `{ get; private set; }` |
| 다른 클래스가 바꿔야 한다 | `public` 함수를 만들어 규칙을 적용한다 |

## 주의할 점

- 이름은 대문자로 시작한다.
- `[SerializeField]`는 프로퍼티에 그대로 쓸 수 없다. Inspector에 보여야 하면 변수로 만든다.
- 프로퍼티 안에서 오래 걸리는 일을 하지 않는다. 읽는 쪽은 변수처럼 가볍다고 생각하고 쓴다.
