# 화면 그리기 줄이기
> 그래픽 명령과 겹쳐 그리는 양을 줄인다.

## 느려지는 이유

| 원인 | 뜻 | 줄이는 방법 |
|---|---|---|
| 드로우 콜 | "이것을 그려라"라는 명령의 수 | 그림을 한 장에 모은다 |
| 겹쳐 그리기 | 같은 자리를 여러 번 칠함 | 큰 반투명 그림을 줄인다 |
| UI 다시 만들기 | 글자 하나가 바뀌어도 Canvas 전체를 계산 | Canvas를 나눈다 |

Game 창 오른쪽 위의 **Stats**에서 `Batches`를 본다. 드로우 콜과 비슷한 값이고 작을수록 좋다.

## 스프라이트 아틀라스

여러 그림을 한 장으로 합친 것이다. 같은 장에 있으면 한 번에 그릴 수 있다.

1. Project 창에서 **Create > 2D > Sprite Atlas**를 만든다.
2. **Objects for Packing**에 그림이나 폴더를 넣는다.
3. **Pack Preview**를 눌러 확인한다.

| 나누는 기준 | 예시 |
|---|---|
| 함께 나오는 것끼리 | 시작 화면 UI, 전투 UI, 1스테이지 적 |
| 따로 두는 것 | 화면 전체 배경 |

코드는 바꾸지 않아도 된다. 이름으로 꺼내야 할 때만 아래처럼 쓴다.

```csharp file
using UnityEngine;
using UnityEngine.U2D;

public class AtlasExample : MonoBehaviour
{
    [SerializeField] private SpriteAtlas atlas;

    public void Change(string iconName)
    {
        GetComponent<SpriteRenderer>().sprite = atlas.GetSprite(iconName);
    }
}
```

`GetSprite`는 부를 때마다 복사본을 만든다. 결과를 변수에 담아 두고 쓴다.

## Canvas 나누기

| Canvas | 넣을 것 |
|---|---|
| 고정 | 배경, 틀, 바뀌지 않는 글자 |
| 자주 바뀜 | 시간, 점수, 체력바 |
| 팝업 | 열고 닫는 창 |

Canvas 안에 Canvas를 하나 더 붙이면 그 안의 변화가 밖에 영향을 주지 않는다.

## UI에서 바로 할 수 있는 것

- 누르지 않는 Image와 글자는 **Raycast Target**을 끈다.
- 투명도 0으로 숨기지 말고 `SetActive(false)`나 Canvas의 `enabled = false`로 끈다.
- 움직이는 목록이 아니면 Layout Group을 겹겹이 쓰지 않는다.
- 전체 화면 팝업이 열리면 뒤의 게임 화면을 끈다.

```csharp file
using UnityEngine;

public class ScreenSwitch : MonoBehaviour
{
    [SerializeField] private Canvas shop;
    [SerializeField] private Camera gameCamera;

    public void SetShop(bool isOpen)
    {
        shop.enabled = isOpen;          // 게임오브젝트를 끄는 것보다 다시 켤 때 빠르다
        gameCamera.enabled = !isOpen;   // 가려진 게임은 그리지 않는다
    }
}
```

카메라를 끄려면 상점 Canvas가 **Screen Space - Overlay**여야 한다. 다른 방식은 카메라가 있어야 보인다.

## 2D에서 조심할 것

| 항목 | 기준 |
|---|---|
| 파티클 | Max Particles를 필요한 만큼만 |
| 2D 조명 | 개수를 적게. 휴대폰에서 확인 |
| 큰 투명 여백 | 그림의 빈 부분을 잘라 낸다 |
| 화면 효과(Post Processing) | 꼭 필요한 것만 |

## 확인하는 방법

**Window > Analysis > Frame Debugger**를 열고 **Enable**을 누르면 그리는 순서가 하나씩 보인다. 합쳐지지 않은 이유도 알려 준다.
