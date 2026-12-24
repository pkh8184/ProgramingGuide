# 깊이가 느껴지는 배경
> 먼 배경은 느리게, 가까운 배경은 빠르게 움직인다.

## 동작

카메라가 움직일 때 배경이 일부만 따라간다. 이 방법을 **패럴랙스**라고 한다.

## 작성 방법

배경 층마다 하나씩 붙인다.

```csharp file
using UnityEngine;

public class ParallaxLayer : MonoBehaviour
{
    [SerializeField, Range(0f, 1f)] private float follow = 0.5f;
    [SerializeField] private float width = 20f;

    private Transform cameraTransform;
    private float startX;

    private void Awake()
    {
        cameraTransform = Camera.main.transform;
        startX = transform.position.x;
    }

    private void LateUpdate()
    {
        float cameraX = cameraTransform.position.x;
        float behind = cameraX * (1f - follow);     // 카메라보다 뒤처진 거리

        if (behind > startX + width)
        {
            startX += width;
        }
        else if (behind < startX - width)
        {
            startX -= width;
        }

        Vector3 position = transform.position;
        position.x = startX + cameraX * follow;
        transform.position = position;
    }
}
```

카메라가 움직인 **뒤**에 맞춰야 하므로 `LateUpdate`를 쓴다.

끝없이 이어지게 하려면 같은 그림을 양옆에 자식으로 하나씩 놓는다. `width`에는 그림 하나의 가로 길이를 넣는다.

## 숫자 정하기

| 층 | `follow` | `Order in Layer` |
|---|---|---|
| 하늘 | 1 | -40 |
| 먼 산 | 0.8 | -30 |
| 숲 | 0.5 | -20 |
| 가까운 나무 | 0.2 | -10 |
| 땅과 플레이어 | 붙이지 않음 | 0 |

1이면 카메라를 완전히 따라가 멈춘 것처럼 보인다. 0이면 땅과 똑같이 지나간다.

## 확인

- [ ] 오른쪽과 왼쪽으로 멀리 가도 배경이 끊기지 않는다.
- [ ] 배경이 떨리지 않는다.

## 주의할 점

- 카메라의 따라가기도 `LateUpdate`라면 어느 쪽이 먼저일지 정해지지 않아 떨릴 수 있다. `Project Settings > Script Execution Order`에서 배경을 뒤로 보낸다.
- 큰 배경 여러 장은 휴대폰에서 느릴 수 있다. [그리기 줄이기](perf-draw.html)를 본다.
