# 게임 예제: 카드 짝 맞추기
> 카드를 두 장씩 뒤집어 같은 그림을 찾는 게임. UI와 코루틴을 익힌다.

## 규칙

- 뒤집힌 카드 12장에서 같은 그림 6쌍을 찾는다.
- 두 장이 같으면 그대로 두고, 다르면 잠시 뒤 다시 뒤집는다.
- 모두 찾으면 끝난다. 뒤집은 횟수가 적을수록 잘한 것이다.

## 익히는 것

| 스크립트 | 역할 | 사용하는 개념 |
|---|---|---|
| `Card` | 카드 한 장의 앞뒤 | [버튼](ui-button.html) |
| `CardGame` | 섞기, 비교, 승리 | [배열과 리스트](list.html), [코루틴](coroutine.html) |

이 게임은 물리와 충돌을 쓰지 않는다. **UI만으로** 만든다.

## 1. 화면 만들기

1. Canvas를 만들고 Canvas Scaler를 **Scale With Screen Size**, `1080 x 1920`으로 한다.
2. 빈 게임오브젝트 `Board`를 만들고 크기를 `960 x 1280`으로 한다.
3. `Board`에 **Grid Layout Group**을 붙인다. Cell Size `220 x 300`, Spacing `20 x 20`.
4. Constraint는 **Fixed Column Count** `4`로 한다.
5. 위쪽에 TextMeshPro 글자를 만든다.

## 2. 카드 프리팹

**UI > Button - TextMeshPro**를 만들고 이름을 `Card`로 바꾼다. 안의 글자를 크게 키우고 프리팹으로 만든다.

```csharp file cards
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class Card : MonoBehaviour
{
    [SerializeField] private Button button;
    [SerializeField] private Image background;
    [SerializeField] private TMP_Text label;

    private CardGame game;

    public int Number { get; private set; }

    public void Setup(CardGame owner, int number)
    {
        game = owner;
        Number = number;
        button.onClick.AddListener(Click);
        Hide();
    }

    private void Click()
    {
        game.Pick(this);
    }

    public void Show()
    {
        label.text = Number.ToString();
        background.color = Color.white;
        button.interactable = false;   // 열린 카드는 다시 누를 수 없다
    }

    public void Hide()
    {
        label.text = "?";
        background.color = Color.yellow;
        button.interactable = true;
    }
}
```

그림을 쓰려면 `int number`와 함께 `Sprite`를 받아 `background.sprite`에 넣는다.

## 3. 게임 진행

```csharp file cards
using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;

public class CardGame : MonoBehaviour
{
    [SerializeField] private Card prefab;
    [SerializeField] private Transform board;
    [SerializeField] private TMP_Text label;
    [SerializeField] private int pairs = 6;

    private Card first;
    private bool isWaiting;
    private int found;
    private int tries;

    private void Start()
    {
        List<int> numbers = new List<int>();
        for (int i = 1; i <= pairs; i++)
        {
            numbers.Add(i);   // 같은 숫자를 두 장씩
            numbers.Add(i);
        }
        Shuffle(numbers);

        foreach (int number in numbers)
        {
            Card card = Instantiate(prefab, board);
            card.Setup(this, number);
        }
        ShowState();
    }

    private void Shuffle(List<int> numbers)
    {
        for (int i = numbers.Count - 1; i > 0; i--)
        {
            int other = Random.Range(0, i + 1);
            int saved = numbers[i];
            numbers[i] = numbers[other];
            numbers[other] = saved;
        }
    }

    public void Pick(Card card)
    {
        if (isWaiting)
        {
            return;   // 두 장을 비교하는 중
        }
        card.Show();

        if (first == null)
        {
            first = card;
            return;
        }

        tries++;
        StartCoroutine(Compare(first, card));
        first = null;
    }

    private IEnumerator Compare(Card a, Card b)
    {
        if (a.Number == b.Number)
        {
            found++;
            ShowState();
            yield break;
        }

        isWaiting = true;
        ShowState();
        yield return new WaitForSeconds(0.8f);   // 외울 시간을 준다
        a.Hide();
        b.Hide();
        isWaiting = false;
    }

    private void ShowState()
    {
        label.text = found == pairs ? $"CLEAR!  {tries} tries" : $"{found} / {pairs}   {tries} tries";
    }
}
```

## 핵심 부분

| 부분 | 하는 일 |
|---|---|
| `Shuffle` | 뒤에서부터 무작위 자리와 바꾼다. 모든 순서가 같은 확률로 나온다 |
| `first == null` | 첫 번째 카드인지 두 번째 카드인지 구분한다 |
| `isWaiting` | 비교하는 동안 세 번째 카드를 누르지 못하게 한다 |
| `yield break` | 코루틴을 여기서 끝낸다 |

## 4. 연결

| 게임오브젝트 | 항목 | 넣을 것 |
|---|---|---|
| Card 프리팹 | Button, Background, Label | 자기 자신, 자기 자신, 안의 글자 |
| CardGame | Prefab, Board, Label | Card 프리팹, Board, 위쪽 글자 |

## 확인

- [ ] 실행할 때마다 배치가 다르다.
- [ ] 다른 두 장은 0.8초 뒤에 뒤집힌다.
- [ ] 기다리는 동안 다른 카드가 눌리지 않는다.
- [ ] 6쌍을 모두 찾으면 `CLEAR!`가 나온다.

## 확장

| 과제 | 방법 |
|---|---|
| 뒤집는 움직임 | 가로 크기를 0으로 줄였다 늘린다. [UI 움직임](ui-effect.html) |
| 제한 시간 | [조합 2: 타이머](combo-timer.html) |
| 난이도 고르기 | `pairs`를 8, 10으로 바꾼다 |
| 최소 횟수 저장 | [저장하기](save-data.html) |
