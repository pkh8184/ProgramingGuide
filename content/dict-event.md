# 자동 실행 함수 사전
> 내용은 내가 적고, 호출은 Unity가 하는 함수.

이 함수들은 **이름과 받을 값이 정해져 있다.** 철자가 하나라도 다르면 오류 없이 실행만 되지 않는다. [MonoBehaviour](monobehaviour.html)를 물려받은 클래스에서만 동작한다.

## 시간에 따라 실행

### Start {\bStart\(}
게임이 시작될 때, 첫 `Update` 직전에 한 번 실행된다.

- **쓰는 곳**: 처음 값 정하기, 컴포넌트 가져오기
- 실행 중에 만든 게임오브젝트는 만들어진 뒤에 한 번 실행된다.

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
통과하지 못하는 게임오브젝트와 부딪힌 순간 한 번 실행된다.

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

## 켜지고 꺼질 때

### Awake {\bAwake\(}
게임오브젝트가 처음 켜질 때 한 번 실행된다. `Start`보다 먼저다.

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

## 닿아 있는 동안과 떨어진 순간

### OnTriggerStay2D {\bOnTriggerStay2D\(}
트리거에 닿아 있는 동안 계속 실행된다.

- **쓰는 곳**: 독 웅덩이, 회복 지역
- **비교**: 한 번만 필요하면 `OnTriggerEnter2D`를 쓴다.

```csharp file
using UnityEngine;

public class StayWord : MonoBehaviour
{
    private float time;

    private void OnTriggerStay2D(Collider2D other)
    {
        time += Time.deltaTime;
        Debug.Log("머문 시간 " + time);
    }
}
```

### OnTriggerExit2D {\bOnTriggerExit2D\(}
트리거에서 벗어난 순간 한 번 실행된다.

- **쓰는 곳**: 상점 창 닫기, 안내 글자 숨기기

```csharp file
using UnityEngine;

public class ExitWord : MonoBehaviour
{
    [SerializeField] private GameObject guide;

    private void OnTriggerEnter2D(Collider2D other)
    {
        guide.SetActive(true);
    }

    private void OnTriggerExit2D(Collider2D other)
    {
        guide.SetActive(false);
    }
}
```

### OnCollisionStay2D {\bOnCollisionStay2D\(}
통과하지 못하는 게임오브젝트와 닿아 있는 동안 계속 실행된다.

```csharp file
using UnityEngine;

public class TouchStayWord : MonoBehaviour
{
    private void OnCollisionStay2D(Collision2D collision)
    {
        Debug.Log("닿아 있음: " + collision.gameObject.name);
    }
}
```

### OnCollisionExit2D {\bOnCollisionExit2D\(}
통과하지 못하는 게임오브젝트에서 떨어진 순간 한 번 실행된다.

```csharp file
using UnityEngine;

public class LeaveWord : MonoBehaviour
{
    private void OnCollisionExit2D(Collision2D collision)
    {
        Debug.Log("떨어짐: " + collision.gameObject.name);
    }
}
```

## 화면과 앱의 상태

### OnBecameInvisible {\bOnBecameInvisible\(}
게임오브젝트가 모든 카메라의 화면 밖으로 나간 순간 실행된다.

- **쓰는 곳**: 화면을 벗어난 총알 없애기
- **주의**: 편집기에서는 Scene 창에 보여도 화면 안으로 친다.

```csharp file
using UnityEngine;

public class InvisibleWord : MonoBehaviour
{
    private void OnBecameInvisible()
    {
        Destroy(gameObject);
    }
}
```

### OnApplicationPause {\bOnApplicationPause\(}
앱이 뒤로 내려가거나 다시 돌아올 때 실행된다.

- **받는 값**: `bool paused`. 내려가면 `true`, 돌아오면 `false`다.
- **쓰는 곳**: 휴대폰에서 저장하기. [앱의 상태](app-state.html)

```csharp file
using UnityEngine;

public class PauseWord : MonoBehaviour
{
    private void OnApplicationPause(bool paused)
    {
        if (paused)
        {
            PlayerPrefs.Save();
        }
    }
}
```

### OnApplicationFocus {\bOnApplicationFocus\(}
앱이 입력을 받는 상태가 되거나 벗어날 때 실행된다.

- **받는 값**: `bool focused`. 화면 키보드나 알림 창이 떠도 `false`가 될 수 있다.

```csharp file
using UnityEngine;

public class FocusWord : MonoBehaviour
{
    private void OnApplicationFocus(bool focused)
    {
        Debug.Log("조작 가능: " + focused);
    }
}
```

### OnApplicationQuit {\bOnApplicationQuit\(}
게임이 정상적으로 꺼질 때 실행된다.

- **주의**: 휴대폰에서는 실행되지 않을 수 있다. 저장은 `OnApplicationPause`에서 한다.

```csharp file
using UnityEngine;

public class QuitWord : MonoBehaviour
{
    private void OnApplicationQuit()
    {
        Debug.Log("종료");
    }
}
```

## 3D에서 닿았을 때

### OnTriggerEnter {\bOnTriggerEnter\(}
3D 트리거에 닿은 순간 실행된다. 2D의 `OnTriggerEnter2D`와 같은 역할이다.

- **주의**: 2D 게임오브젝트에는 반응하지 않는다. 이름 끝의 `2D`를 확인한다.

```csharp file
using UnityEngine;

public class Trigger3DWord : MonoBehaviour
{
    private void OnTriggerEnter(Collider other)
    {
        Debug.Log(other.name);
    }
}
```

### OnCollisionEnter {\bOnCollisionEnter\(}
3D 게임오브젝트와 부딪힌 순간 실행된다.

```csharp file
using UnityEngine;

public class Bump3DWord : MonoBehaviour
{
    private void OnCollisionEnter(Collision collision)
    {
        Debug.Log(collision.gameObject.name);
    }
}
```
