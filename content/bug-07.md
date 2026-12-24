# 버그 7: 같은 리스트를 나눠 쓰기
> 복사한 줄 알았던 목록이 함께 비워진다.

## 증상

게임을 시작할 때 덱을 보관해 두고, 다시 시작하면 보관한 덱으로 되돌린다. 그런데 다시 시작하면 카드가 0장이다.

## 문제 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class DeckReset : MonoBehaviour
{
    private List<string> deck = new List<string> { "공격", "방어", "회복" };
    private List<string> startDeck;

    private void Start()
    {
        startDeck = deck;

        PlayAllCards();
        Debug.Log($"사용 후 {deck.Count}장");

        deck = startDeck;
        Debug.Log($"다시 시작 {deck.Count}장");
        // 목표: 사용 후 0장, 다시 시작 3장
        // 출력: 사용 후 0장, 다시 시작 0장
    }

    private void PlayAllCards()
    {
        while (deck.Count > 0)
        {
            deck.RemoveAt(deck.Count - 1);
        }
    }
}
```

## 확인하는 방법

`PlayAllCards()` 바로 다음 줄에서 **건드리지 않은 쪽**인 `startDeck.Count`를 출력한다. 3이 아니면 둘은 같은 목록이다.

`ReferenceEquals`로 직접 물어볼 수도 있지만, 개수를 출력하는 것만으로 충분하다.

<details class="answer"><summary>힌트 보기</summary>

- 이 코드에서 `new List`는 몇 번 실행되는가? 목록은 그 수만큼만 있다.
- `startDeck = deck`은 카드를 옮기는가, 같은 목록을 가리키게 하는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

리스트는 참조다. `startDeck = deck`은 카드를 복사하지 않고 **같은 목록에 이름을 하나 더** 붙인다.

`new List<string>(deck)`은 내용이 같은 새 목록을 만든다. 보관할 때와 되돌릴 때 모두 새로 만든다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class DeckReset : MonoBehaviour
{
    private List<string> deck = new List<string> { "공격", "방어", "회복" };
    private List<string> startDeck;

    private void Start()
    {
        startDeck = new List<string>(deck);

        PlayAllCards();
        Debug.Log($"사용 후 {deck.Count}장");

        deck = new List<string>(startDeck);
        Debug.Log($"다시 시작 {deck.Count}장");
        // 출력: 사용 후 0장, 다시 시작 3장
    }

    private void PlayAllCards()
    {
        while (deck.Count > 0)
        {
            deck.RemoveAt(deck.Count - 1);
        }
    }
}
```

되돌릴 때 `deck = startDeck`으로 두면 첫 번째 재시작은 되고 **두 번째 재시작부터** 다시 0장이 된다.

</details>

## 어디까지 복사되는가

| 목록 | `new List<T>(원본)`의 결과 |
|---|---|
| `List<int>`, `List<string>` | 완전히 따로 쓸 수 있다 |
| `List<Monster>` (클래스) | 목록은 따로지만 안의 몬스터는 같은 것이다 |

클래스가 든 목록은 몬스터마다 `new Monster()`로 새로 만들어 값을 옮겨야 완전히 나뉜다.

## 같은 실수가 나는 곳

- `ScriptableObject`에 든 목록을 그대로 받아 쓰다가 원본 데이터가 바뀐다. 편집기에서는 게임을 꺼도 남는다.
- 적마다 같은 `Stats` 객체를 넣어 준다. 하나를 때리면 모두의 체력이 줄어든다.
- 되돌리기 기록에 판의 배열을 그대로 넣는다. 모든 기록이 지금 판과 같아진다.

값과 참조의 차이는 [12일: 넘긴 값이 바뀌는 때](fn-12.html)에 있다.
