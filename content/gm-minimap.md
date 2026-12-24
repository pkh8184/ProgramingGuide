# 미니맵
> 카메라를 하나 더 써서 화면 구석에 작은 지도를 보여 준다.

## 동작

두 번째 카메라가 맵을 넓게 찍고, 그 화면을 UI에 표시한다.

## 만드는 순서

1. Project 창에서 `Create > Rendering > Render Texture`를 만들고 크기를 256 × 256으로 한다.
2. `Camera`를 하나 더 만들어 이름을 `MiniMapCamera`로 한다. `Audio Listener`는 지운다.
3. `Projection`을 `Orthographic`, `Size`를 15로 하고 `Output Texture`에 1번을 넣는다.
4. Canvas에 `UI > Raw Image`를 만들고 `Texture`에 1번을 넣는다.
5. `MiniMapCamera`에 아래 스크립트를 붙인다.

`Render Texture`는 카메라가 찍은 화면을 담는 그림이다.

## 작성 방법

```csharp file
using UnityEngine;

public class MiniMapCamera : MonoBehaviour
{
    [SerializeField] private Transform player;

    private void LateUpdate()
    {
        if (player != null)
        {
            Vector3 position = player.position;
            position.z = transform.position.z;     // 카메라의 z는 그대로 둔다
            transform.position = position;
        }
    }
}
```

## 점으로 표시하기

작게 보이면 그림을 알아보기 어렵다. 지도에만 보이는 점을 따로 만든다.

1. 레이어 `MiniMap`을 추가한다.
2. 플레이어와 적의 자식으로 큰 `Circle`을 넣고 레이어를 `MiniMap`으로 한다.
3. `MiniMapCamera`의 `Culling Mask`에는 `MiniMap`과 땅만 켠다.
4. 원래 카메라의 `Culling Mask`에서는 `MiniMap`을 끈다.

`Culling Mask`는 카메라가 찍을 레이어를 고르는 설정이다.

## 확인

- [ ] 큰 화면에는 점이 보이지 않고 지도에만 보인다.
- [ ] 움직이면 지도도 따라간다.

## 주의할 점

- 카메라가 두 개면 그리는 일도 늘어난다. 휴대폰에서는 `Render Texture`를 작게 하고 [측정](perf-measure.html)한다.
- 맵이 한 화면에 다 보이는 게임에는 필요 없다.
