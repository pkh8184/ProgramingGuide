# 과제 20: 열쇠와 문
> 가진 물건에 따라 문이 열린다.

## 만들 것

빨간 열쇠를 얻으면 빨간 문이, 파란 열쇠를 얻으면 파란 문이 열린다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 플레이어 | `Rigidbody 2D`(Gravity Scale 0), `Collider 2D`, `PhysicsMove.cs`, `KeyHolder.cs` |
| 열쇠 | `Collider 2D`(Is Trigger), `KeyItem.cs` |
| 문 | `Box Collider 2D`(Is Trigger 끔), `Door.cs` |

위치를 직접 바꾸면 문을 뚫고 지나갈 수 있다. 플레이어는 아래처럼 **물리로** 움직인다. `Freeze Rotation Z`도 켠다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class PhysicsMove : MonoBehaviour
{
    [SerializeField] private float speed = 4f;

    private Rigidbody2D body;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        Vector2 move = Vector2.zero;
        if (Keyboard.current.wKey.isPressed) move.y += 1f;
        if (Keyboard.current.sKey.isPressed) move.y -= 1f;
        if (Keyboard.current.dKey.isPressed) move.x += 1f;
        if (Keyboard.current.aKey.isPressed) move.x -= 1f;
        body.linearVelocity = move.normalized * speed;
    }
}
```

## 조건

- [ ] 문과 열쇠의 색 이름은 Inspector에서 정한다.
- [ ] 색이 100개로 늘어도 코드를 고치지 않는다.
- [ ] 맞는 열쇠가 없으면 Console에 필요한 색을 알려 준다.

<details class="answer"><summary>힌트 보기</summary>

- 플레이어가 가진 색 이름을 `HashSet<string>`에 넣는다.
- 문은 플레이어에게 "이 색이 있는가"만 묻는다. `if (color == "red")`를 만들지 않는다.

관련 페이지: [충돌](collision.html), [조합 3: 스크립트끼리 연결](combo-connect.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`KeyHolder.cs`

```csharp file task20
using System.Collections.Generic;
using UnityEngine;

public class KeyHolder : MonoBehaviour
{
    private readonly HashSet<string> keys = new HashSet<string>();

    public void AddKey(string color)
    {
        keys.Add(color);
    }

    public bool HasKey(string color)
    {
        return keys.Contains(color);
    }
}
```

`KeyItem.cs`

```csharp file task20
using UnityEngine;

public class KeyItem : MonoBehaviour
{
    [SerializeField] private string keyColor = "빨강";

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.TryGetComponent(out KeyHolder holder))
        {
            holder.AddKey(keyColor);
            Destroy(gameObject);
        }
    }
}
```

`Door.cs`

```csharp file task20
using UnityEngine;

public class Door : MonoBehaviour
{
    [SerializeField] private string keyColor = "빨강";

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (!collision.gameObject.TryGetComponent(out KeyHolder holder))
        {
            return;
        }

        if (holder.HasKey(keyColor))
        {
            gameObject.SetActive(false);
        }
        else
        {
            Debug.Log($"{keyColor} 열쇠가 필요하다");
        }
    }
}
```

</details>

## 더 해보기

- 문을 열면 열쇠가 사라지게 한다.
- 문이 바로 없어지지 않고 위로 올라가게 한다. [19일: 콜백](fn-19.html)의 `MoveTo`를 쓴다.
