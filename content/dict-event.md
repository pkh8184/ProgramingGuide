# 자동 실행 함수 사전
> 내용은 내가 적고, 호출은 Unity가 하는 함수.

이 함수들은 **이름과 받을 값이 정해져 있다.** 철자가 하나라도 다르면 오류 없이 실행만 되지 않는다. [MonoBehaviour](monobehaviour.html)를 물려받은 클래스에서만 동작한다.

## 시간에 따라 실행

### Start {\bStart\(}
게임이 시작될 때, 첫 `Update` 직전에 한 번 실행된다.

- **쓰는 곳**: 처음 값 정하기, 컴포넌트 가져오기
- 실행 중에 만든 물체는 만들어진 뒤에 한 번 실행된다.

```csharp file
using UnityEngine;

public class StartWord : MonoBehaviour
{
    private Rigidbody2D body;

    private void Start()
    {
        body = GetComponent<Rigidbody2D>();
    }
}
```

### Update {\bUpdate\(}
프레임마다 실행된다. 1초에 수십 번 이상이다.

- **쓰는 곳**: 키 입력 확인, 시간 재기, 단순한 이동
- 이동이나 시간에는 `Time.deltaTime`을 함께 쓴다.

```csharp file
using UnityEngine;

public class UpdateWord : MonoBehaviour
{
    private float time;

    private void Update()
    {
        time += Time.deltaTime;   // 지난 시간
    }
}
```

### FixedUpdate {\bFixedUpdate\(}
일정한 시간 간격마다 실행된다. 기본은 0.02초다.

- **쓰는 곳**: `Rigidbody2D`를 이용한 이동

```csharp file
using UnityEngine;

public class FixedUpdateWord : MonoBehaviour
{
    private Rigidbody2D body;

    private void Start()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void FixedUpdate()
    {
        Vector2 move = new Vector2(2f, 0f) * Time.fixedDeltaTime;
        body.MovePosition(body.position + move);
    }
}
```

## 닿았을 때 실행

### OnTriggerEnter2D {\bOnTriggerEnter2D\(}
트리거에 닿은 순간 한 번 실행된다.

- **받는 값**: `Collider2D other`. 닿은 상대다.
- **쓰는 곳**: 코인 획득, 데미지, 도착 지점
- **조건**: 한쪽의 Is Trigger가 켜져 있고, 한쪽에 Rigidbody 2D가 있어야 한다.

```csharp file
using UnityEngine;

public class TriggerWord : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Player"))
        {
            Debug.Log("플레이어가 닿음");
        }
    }
}
```

### OnCollisionEnter2D {\bOnCollisionEnter2D\(}
통과하지 못하는 물체와 부딪힌 순간 한 번 실행된다.

- **받는 값**: `Collision2D collision`. 부딪힌 상대와 위치 같은 정보다.
- **쓰는 곳**: 벽이나 바닥에 닿았는지 확인

```csharp file
using UnityEngine;

public class BumpWord : MonoBehaviour
{
    private void OnCollisionEnter2D(Collision2D collision)
    {
        Debug.Log(collision.gameObject.name);
    }
}
```

### OnPointerClick {\bOnPointerClick\(}
UI를 눌렀을 때 한 번 실행된다.

- **받는 값**: `PointerEventData eventData`. 누른 위치 같은 정보다.
- **조건**: 클래스 이름 뒤에 `IPointerClickHandler`가 있어야 하고, 장면에 EventSystem이 있어야 한다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class PointerClickWord : MonoBehaviour, IPointerClickHandler
{
    public void OnPointerClick(PointerEventData eventData)
    {
        Debug.Log("눌림");
    }
}
```

## 닿아 있는 동안과 떨어졌을 때

계속 닿아 있는 동안은 `Enter` 대신 `Stay`, 떨어진 순간은 `Exit`를 쓴다. 예: `OnTriggerExit2D`

## 켜지고 꺼질 때

### Awake {\bAwake\(}
물체가 처음 켜질 때 한 번 실행된다. `Start`보다 먼저다.

### OnEnable {\bOnEnable\(}
켜질 때마다 실행된다. 이벤트를 등록하는 곳이다.

### OnDisable {\bOnDisable\(}
꺼질 때마다 실행된다. 이벤트 등록을 취소하는 곳이다.

### OnDestroy {\bOnDestroy\(}
없어질 때 한 번 실행된다.

### LateUpdate {\bLateUpdate\(}
모든 `Update`가 끝난 뒤 실행된다. 카메라 이동에 쓴다.

### OnValidate {\bOnValidate\(}
편집기에서 Inspector 값을 바꾸면 실행된다.

## UI를 누르고 끌 때

### OnPointerDown {\bOnPointerDown\b}
UI를 누른 순간 실행된다. `IPointerDownHandler`가 필요하다.

### OnPointerUp {\bOnPointerUp\b}
UI에서 뗀 순간 실행된다. `IPointerUpHandler`가 필요하다.

### OnBeginDrag {\bOnBeginDrag\b}
끌기 시작할 때 한 번 실행된다.

### OnDrag {\bOnDrag\b}
끄는 동안 움직일 때마다 실행된다.

### OnEndDrag {\bOnEndDrag\b}
끌기가 끝났을 때 한 번 실행된다.

### OnDrop {\bOnDrop\b}
끌던 것을 이 UI 위에 놓았을 때 실행된다.
