# Inspector 연결
> 코드의 변수를 Unity 화면에서 직접 설정하는 방법.

## 뜻

변수 앞에 `[SerializeField]`를 붙이면 Inspector 창에 항목이 나타난다. 코드를 고치지 않고 값을 바꾸거나 다른 물체를 연결할 수 있다.

## 주로 쓰는 곳

- 이동 속도, 체력처럼 **실행해 보며 조절할 값**
- 점수를 표시할 글자, 생성할 적처럼 **다른 물체를 연결할 때**

## 작성 방법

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

### 연결하는 순서

1. 스크립트를 물체에 붙인다.
2. Inspector에 `Speed`와 `Target` 항목이 생긴다.
3. `Speed`에 숫자를 입력한다.
4. `Target`에 Hierarchy의 물체를 끌어다 놓는다.

## 주의할 점

- `target`을 연결하지 않고 실행하면 `UnassignedReferenceException` 오류가 난다. 항목이 `None`으로 남아 있지 않은지 확인한다.
- **스크립트를 붙인 뒤에는 코드의 처음 값이 아니라 Inspector의 값이 쓰인다.** 코드에서 `speed = 3f`를 `10f`로 고쳐도 변화가 없다면 Inspector의 값을 바꾼다.

## 직접 해보기

[MoveRight](lifecycle.html)의 `speed` 앞에 `[SerializeField]`를 붙인다. 실행 중에 Inspector에서 값을 바꾸면 속도가 바로 달라진다.
