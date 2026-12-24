# 4단계: 코인
> 플레이어가 닿으면 점수를 올리고 다른 위치로 옮긴다.

## 게임오브젝트 만들기

1. **2D Object > Sprites > Circle**을 만들고 이름을 `Coin`으로 바꾼다.
2. Position은 X `3`, Y `2`, Z `0`으로 바꾼다.
3. Scale은 X `0.6`, Y `0.6`, Z `1`로 바꾼다.
4. 색은 노란색으로 바꾼다.
5. Circle Collider 2D를 붙이고 **Is Trigger를 켠다.**

## 코드

`Coin` 스크립트를 만들어 Coin에 붙인다.

```csharp file game Coin
using UnityEngine;

public class Coin : MonoBehaviour
{
    [SerializeField] private GameManager gameManager;

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Player"))
        {
            gameManager.AddScore(1);
            MoveToRandomPosition();
        }
    }

    private void MoveToRandomPosition()
    {
        float x = Random.Range(-7.5f, 7.5f);
        float y = Random.Range(-4f, 3f);
        transform.position = new Vector3(x, y, 0f);
    }
}
```

## 연결

Coin을 선택하고 `Game Manager` 항목에 GameManager 게임오브젝트를 끌어다 놓는다.

## 코드 설명

| 부분 | 하는 일 |
|---|---|
| `OnTriggerEnter2D` | 무언가 닿았을 때 Unity가 호출한다 |
| `CompareTag("Player")` | 닿은 것이 플레이어인지 확인한다. 적이 닿으면 무시한다 |
| `MoveToRandomPosition` | 화면 안의 무작위 위치로 옮긴다 |

세로 범위의 최댓값이 3인 이유는 위쪽의 점수 글자와 겹치지 않게 하기 위해서다. 코인을 없애고 새로 만드는 대신 위치만 옮기므로 코드가 짧다.

## 확인

- [ ] 코인에 닿으면 점수가 1 오른다.
- [ ] 코인이 다른 곳으로 옮겨진다.
- [ ] 10개를 모으면 `CLEAR!`가 나오고 게임이 멈춘다.
- [ ] R을 누르면 다시 시작한다.

반응이 없으면 Player의 태그가 `Player`인지, 코인의 Is Trigger가 켜져 있는지 확인한다.
