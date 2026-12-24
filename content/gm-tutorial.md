# 튜토리얼
> 설명을 읽게 하지 않고 직접 해 보게 한다.

## 동작

"오른쪽으로 움직이세요"를 보여 주고, **실제로 움직이면** 다음 단계로 간다. 한 번 끝내면 다시 나오지 않는다.

## 작성 방법

```csharp file
using System;
using System.Collections;
using TMPro;
using UnityEngine;
using UnityEngine.InputSystem;

public class Tutorial : MonoBehaviour
{
    private const string DoneKey = "tutorialDone";

    [SerializeField] private TMP_Text label;
    [SerializeField] private Transform player;
    [SerializeField] private Transform goal;

    private IEnumerator Start()
    {
        if (PlayerPrefs.GetInt(DoneKey, 0) == 1)
        {
            label.gameObject.SetActive(false);
            yield break;
        }

        float startX = player.position.x;
        yield return StartCoroutine(Step("D를 눌러 오른쪽으로 간다", () => player.position.x > startX + 2f));
        yield return StartCoroutine(Step("스페이스로 점프한다", () => Keyboard.current.spaceKey.wasPressedThisFrame));
        yield return StartCoroutine(Step("깃발까지 간다", () => Vector2.Distance(player.position, goal.position) < 1f));

        label.gameObject.SetActive(false);
        PlayerPrefs.SetInt(DoneKey, 1);
        PlayerPrefs.Save();
    }

    private IEnumerator Step(string message, Func<bool> isDone)
    {
        label.text = message;
        yield return new WaitUntil(isDone);
        label.text = "좋습니다";
        yield return new WaitForSeconds(0.7f);
    }
}
```

단계를 추가하려면 `Step` 한 줄을 넣는다. 조건은 [18일: Func](fn-18.html)처럼 함수로 넘긴다.

## 좋은 순서

| 순서 | 하는 일 |
|---|---|
| 1 | 안전한 곳에서 움직이게 한다 |
| 2 | 한 가지 행동만 알려 준다 |
| 3 | 그 행동을 꼭 써야 지나가는 곳을 둔다 |
| 4 | 다음 행동을 알려 준다 |

글보다 맵이 먼저다. 낮은 턱을 놓으면 대부분 말하지 않아도 점프를 눌러 본다.

## 확인

- [ ] 설명을 읽지 않고 먼저 움직여도 막히지 않는다.
- [ ] 두 번째 실행에서는 나오지 않는다.
- [ ] 설정에 `튜토리얼 다시 보기`가 있다. `PlayerPrefs.DeleteKey`로 지운다.

## 주의할 점

- 시작하자마자 규칙을 모두 설명하지 않는다. 대부분 읽지 않고 넘긴다.
- 휴대폰에서는 키 이름 대신 손가락 그림을 보여 준다.
