# Inspector 연결 (SerializeField)
> 코드의 변수를 Unity 화면에 표시해 직접 설정하는 방법.

## 뜻

`[SerializeField]`는 **바로 뒤의 변수를 Inspector 창에 표시하라**는 설정이다. 코드를 고치지 않고 값을 바꾸거나 다른 게임오브젝트를 연결할 수 있다.

대괄호 `[ ]`로 감싸 변수 앞에 적는 이런 설정을 **속성(attribute)**이라고 한다. `Serialize`는 값을 저장할 수 있는 형태로 바꾼다는 뜻, `Field`는 클래스에 있는 변수를 뜻한다.

## 주로 쓰는 곳

- 이동 속도, 체력처럼 **실행해 보며 조절할 값**
- 점수를 표시할 글자, 생성할 적처럼 **다른 게임오브젝트를 연결할 때**

## 작성 방법

```text
[SerializeField] private 자료형 이름 = 처음 값;
```

`[SerializeField] private float speed = 3f;`를 나누면 다음과 같다.

| 코드 | 의미 |
|---|---|
| `[SerializeField]` | Inspector 창에 표시한다 |
| `private` | 다른 클래스에서는 쓸 수 없다. [접근 제한자](access.html) |
| `float` | 소수를 넣는다. [자료형](data-type.html) |
| `speed` | 변수 이름. Inspector에는 `Speed`로 표시된다 |
| `= 3f` | 처음 값. 3을 넣는다 |

```csharp file
using UnityEngine;

public class InspectorExample : MonoBehaviour
{
    [SerializeField] private float speed = 3f;
    [SerializeField] private GameObject target;

    private void Start()
    {
        Debug.Log("속도: " + speed);
        Debug.Log("대상: " + target.name);
    }
}
```

`speed`에는 값을 넣고, `target`에는 게임오브젝트를 연결한다. `target`은 처음 값을 적지 않았으므로 연결하기 전에는 비어 있다.

### 연결하는 순서

1. 스크립트를 게임오브젝트에 붙인다.
2. Inspector에 `Speed`와 `Target` 항목이 생긴다.
3. `Speed`에 숫자를 입력한다.
4. `Target`에 Hierarchy의 게임오브젝트를 끌어다 놓는다.

## 없으면 어떻게 되는가

`[SerializeField]`를 지우면 Inspector에서 항목이 사라진다. `speed`는 코드에 적은 3을 그대로 쓰고, `target`은 연결할 방법이 없어 비어 있으므로 실행 중에 오류가 난다.

`public`으로 바꿔도 Inspector에 보인다. 하지만 다른 클래스가 값을 바꿀 수 있게 되므로 `[SerializeField] private`를 쓴다.

## 주의할 점

- `target`을 연결하지 않고 실행하면 `UnassignedReferenceException` 오류가 난다. 항목이 `None`으로 남아 있지 않은지 확인한다.
- **스크립트를 붙인 뒤에는 코드의 처음 값이 아니라 Inspector의 값이 쓰인다.** 코드에서 `speed = 3f`를 `10f`로 고쳐도 변화가 없다면 Inspector의 값을 바꾼다.
- 철자는 `SerializeField`다. `S`와 `F`가 대문자다. 뒤에 `;`를 붙이지 않는다.
- 함수 안에서 만든 변수에는 쓸 수 없다.

## 직접 해보기

[MoveRight](lifecycle.html)의 `speed` 앞에 `[SerializeField]`를 붙인다. 실행 중에 Inspector에서 값을 바꾸면 속도가 바로 달라진다.
