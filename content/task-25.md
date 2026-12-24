# 과제 25: 3, 2, 1, 시작!
> 카운트다운이 끝난 뒤에 게임을 시작한다.

## 만들 것

화면 가운데에 3, 2, 1, `시작!`이 차례로 나오고, 그다음부터 움직일 수 있다.

## 장면 준비

1. Canvas 가운데에 큰 `Text - TextMeshPro`를 놓는다.
2. 과제 15의 플레이어를 놓는다.
3. 빈 게임오브젝트에 `CountdownTask.cs`를 붙이고 글자와 플레이어의 스크립트를 연결한다.

## 조건

- [ ] 숫자마다 크기가 1.5배에서 1배로 줄어든다.
- [ ] 끝날 때까지 플레이어가 움직이지 않는다.
- [ ] `시작!`은 0.5초 뒤 사라진다.
- [ ] 켤 스크립트를 여러 개 연결할 수 있다.

<details class="answer"><summary>힌트 보기</summary>

- 움직임 스크립트의 `enabled`를 끄면 `Update`가 실행되지 않는다.
- 연결할 변수의 자료형을 `MonoBehaviour[]`로 하면 어떤 스크립트든 넣을 수 있다.
- 숫자 하나를 보여 주는 코루틴을 만들고 세 번 이어 실행한다.

관련 페이지: [켜고 끄기와 실행 순서](active.html), [24일: 코루틴 잇기와 멈추기](fn-24.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections;
using TMPro;
using UnityEngine;

public class CountdownTask : MonoBehaviour
{
    [SerializeField] private TMP_Text label;
    [SerializeField] private MonoBehaviour[] startAfter;

    private IEnumerator Start()
    {
        SetPlaying(false);
        for (int i = 3; i > 0; i--)
        {
            yield return StartCoroutine(ShowText(i.ToString(), 1f));
        }

        SetPlaying(true);
        yield return StartCoroutine(ShowText("시작!", 0.5f));
        label.gameObject.SetActive(false);
    }

    private IEnumerator ShowText(string message, float time)
    {
        label.text = message;
        for (float t = 0f; t < time; t += Time.deltaTime)
        {
            label.transform.localScale = Vector3.one * Mathf.Lerp(1.5f, 1f, t / time);
            yield return null;
        }
    }

    private void SetPlaying(bool isPlaying)
    {
        foreach (MonoBehaviour script in startAfter)
        {
            script.enabled = isPlaying;
        }
    }
}
```

`Start`의 결과를 `IEnumerator`로 적으면 `Start` 자체가 코루틴이 된다.

</details>

## 더 해보기

- 숫자마다 소리를 낸다.
