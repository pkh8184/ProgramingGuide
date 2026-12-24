# 카메라
> 플레이어를 따라가고 화면을 흔든다.

## 따라가기

```csharp file
using UnityEngine;

public class CameraFollow : MonoBehaviour
{
    [SerializeField] private Transform target;
    [SerializeField] private float smoothTime = 0.15f;

    private Vector3 velocity;

    private void LateUpdate()
    {
        Vector3 goal = new Vector3(target.position.x, target.position.y, transform.position.z);
        transform.position = Vector3.SmoothDamp(transform.position, goal, ref velocity, smoothTime);
    }
}
```

- 플레이어가 움직인 **뒤에** 따라가도록 `LateUpdate`를 쓴다.
- z는 카메라의 값을 유지한다. 플레이어의 z를 넣으면 화면에 아무것도 보이지 않는다.
- `SmoothDamp`는 부드럽게 다가간다. `ref`는 `velocity`를 함수가 직접 바꾼다는 뜻이다.

플레이어를 Rigidbody 2D로 움직일 때 화면이 떨리면 Rigidbody 2D의 **Interpolate**를 `Interpolate`로 바꾼다.

## 화면 흔들기

카메라를 빈 게임오브젝트의 자식으로 넣고, 부모에는 `CameraFollow`, 카메라에는 `CameraShake`를 붙인다. 서로 위치를 덮어쓰지 않는다. 부모의 z는 `0`, 카메라의 z는 `-10`으로 둔다.

```csharp file
using System.Collections;
using UnityEngine;

public class CameraShake : MonoBehaviour
{
    private Vector3 origin;

    private void Awake()
    {
        origin = transform.localPosition;
    }

    public void Shake(float seconds, float power)
    {
        StopAllCoroutines();
        StartCoroutine(ShakeRoutine(seconds, power));
    }

    private IEnumerator ShakeRoutine(float seconds, float power)
    {
        for (float time = 0f; time < seconds; time += Time.deltaTime)
        {
            transform.localPosition = origin + (Vector3)(Random.insideUnitCircle * power);
            yield return null;
        }
        transform.localPosition = origin;
    }
}
```

`localPosition`은 부모를 기준으로 한 위치다. `Random.insideUnitCircle`은 반지름 1인 원 안의 무작위 위치다. `Shake(0.15f, 0.1f)` 정도에서 시작해 조절한다.

## 직접 만들기와 Cinemachine 비교

| 방법 | 추천 상황 |
|---|---|
| 직접 작성 | 따라가기만 필요할 때, 원리를 배울 때 |
| Cinemachine 패키지 | 맵 경계, 여러 대상, 장면마다 다른 카메라가 필요할 때 |

Cinemachine은 Package Manager에서 설치한다.
