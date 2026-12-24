# MonoBehaviour
> 게임오브젝트에 붙일 수 있는 스크립트의 기본 클래스.

## 뜻

`MonoBehaviour`는 **Unity가 미리 만들어 둔 클래스**다. 내 클래스 이름 뒤에 `: MonoBehaviour`를 적으면 이 클래스의 기능을 물려받는다.

```text
public class Player : MonoBehaviour
             내 클래스   기능을 물려주는 클래스
```

콜론(`:`)으로 다른 클래스의 기능을 물려받는 것을 **상속**이라고 한다.

## 물려받으면 가능한 것

1. 스크립트를 **[게임오브젝트](gameobject.html)에 붙일 수 있다.**
2. Unity가 `Start`, `Update` 같은 함수를 **자동으로 호출한다.**
3. `transform`, `GetComponent`, `Destroy`처럼 이미 만들어진 기능을 **바로 쓸 수 있다.**

`: MonoBehaviour`를 지우면 이 세 가지가 모두 되지 않는다. `Start`를 만들어도 아무도 호출하지 않으므로 실행되지 않는다.

## 작성 방법

```csharp file
using UnityEngine;

public class MonoExample : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("붙어 있는 게임오브젝트: " + gameObject.name);
        transform.position = new Vector3(2f, 0f, 0f);
        Destroy(gameObject, 3f);
    }
}
```

`gameObject`, `transform`, `Destroy`는 이 파일 어디에도 만든 적이 없다. MonoBehaviour에서 물려받았기 때문에 쓸 수 있다.

실행하면 게임오브젝트의 이름을 출력하고, X 2 위치로 옮기고, 3초 뒤에 없앤다.

## 물려받는 주요 기능

| 이름 | 종류 | 하는 일 |
|---|---|---|
| [`gameObject`](dict-object.html) | 값 | 이 스크립트가 붙은 게임오브젝트 |
| [`transform`](dict-object.html) | 값 | 그 게임오브젝트의 위치, 회전, 크기 |
| [`GetComponent`](dict-object.html) | 함수 | 게임오브젝트에 붙은 다른 컴포넌트를 가져온다 |
| [`Instantiate`](dict-object.html) | 함수 | 게임오브젝트를 만든다 |
| [`Destroy`](dict-object.html) | 함수 | 게임오브젝트를 없앤다 |

자동으로 호출되는 함수는 다음과 같다. 이름이 정해져 있고, 필요한 것만 적는다.

| 이름 | 호출되는 때 |
|---|---|
| [`Start`](dict-event.html) | 처음 한 번 |
| [`Update`](dict-event.html) | 프레임마다 |
| [`FixedUpdate`](dict-event.html) | 일정한 시간 간격마다 |
| [`OnTriggerEnter2D`](dict-event.html) | 트리거에 닿았을 때 |
| [`OnCollisionEnter2D`](dict-event.html) | 부딪혔을 때 |

## 언제 붙이는가

- 게임오브젝트를 움직이거나, `Start`나 `Update`가 필요하다: **붙인다.**
- 몬스터의 이름과 체력처럼 데이터만 묶는다: **붙이지 않는다.**

모르겠으면 붙인다. 초급 단계의 스크립트는 거의 모두 붙인다.

### 붙일 수 없는 클래스를 쓰는 방법

`: MonoBehaviour`가 없는 클래스는 잘못된 것이 아니다. 게임오브젝트에 붙이는 대신 다른 스크립트에서 쓴다.

| 모양 | 게임오브젝트에 붙이기 | 쓰는 방법 |
|---|---|---|
| `class Player : MonoBehaviour` | 가능 | Inspector로 끌어다 놓는다 |
| `class Monster` | 불가능 | 다른 스크립트에서 `new Monster()`로 만든다 |
| `static class NumberText` | 불가능 | 다른 스크립트에서 `NumberText.Short(1234)`처럼 바로 쓴다 |
| `class ItemData : ScriptableObject` | 불가능 | [파일로 만들어](scriptable-object.html) Inspector 항목에 연결한다 |

## 주의할 점

- 철자는 `MonoBehaviour`다. `MonoBehavior`로 쓰면 오류 `CS0246`이 난다. `u`가 들어간다.
- `new`로 만들지 않는다. 게임오브젝트에 붙이거나 [Instantiate](prefab.html)로 만든다.
- 게임오브젝트에 붙이지 않은 스크립트는 실행되지 않는다.

## 직접 해보기

빈 게임오브젝트에 `MonoExample`을 붙여 실행한다. 다음으로 `: MonoBehaviour`를 지우고 저장해 Console에 어떤 오류가 나오는지 확인한 뒤 되돌린다.
