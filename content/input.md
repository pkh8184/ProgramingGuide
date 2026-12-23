# 키 입력
> 키보드나 마우스를 눌렀는지 확인하는 방법.

## 뜻

Unity의 **Input System**을 이용해 키가 눌렸는지 확인한다. 결과는 참 또는 거짓이므로 조건문과 함께 쓴다.

## 주로 쓰는 곳

이동, 점프, 공격, 일시 정지 등 플레이어가 조작하는 모든 곳에 쓴다.

## 작성 방법

파일 맨 위에 `using UnityEngine.InputSystem;`이 필요하다. 입력은 `Update`에서 확인한다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class InputExample : MonoBehaviour
{
    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            Debug.Log("점프");
        }

        if (Keyboard.current.dKey.isPressed)
        {
            Debug.Log("오른쪽으로 이동 중");
        }
    }
}
```

| 코드 | 참이 되는 때 | 쓰는 곳 |
|---|---|---|
| `wasPressedThisFrame` | 누른 순간 한 번 | 점프, 공격 |
| `isPressed` | 누르고 있는 동안 계속 | 이동 |
| `wasReleasedThisFrame` | 뗀 순간 한 번 | 힘을 모아 쏘기 |

### 자주 쓰는 키

| 키 | 코드 |
|---|---|
| W A S D | `wKey` `aKey` `sKey` `dKey` |
| 방향키 | `upArrowKey` `downArrowKey` `leftArrowKey` `rightArrowKey` |
| 스페이스, Esc | `spaceKey` `escapeKey` |
| 마우스 왼쪽 버튼 | `Mouse.current.leftButton` |

## 주의할 점

- 인터넷 예제의 `Input.GetKey`나 `Input.GetAxis`는 이전 방식이다. 이 가이드의 프로젝트 설정에서 쓰면 `InvalidOperationException` 오류가 난다. 위의 방식으로 바꿔 쓴다.
- 키가 반응하지 않으면 Game 화면을 한 번 클릭한다.
- 입력을 `FixedUpdate`에서 확인하면 누른 순간을 놓칠 수 있다.

## 직접 해보기

`InputExample`을 붙이고 스페이스와 D를 각각 길게 누른다. 점프는 한 번, 이동은 계속 출력된다.
