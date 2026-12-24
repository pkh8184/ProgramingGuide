# 이벤트
> 어떤 일이 생겼다고 알리면, 관심 있는 쪽이 각자 반응하게 하는 방법.

## 뜻

이벤트는 **"일이 생겼다"는 신호**다. 알리는 쪽은 누가 듣는지 몰라도 된다. 듣는 쪽은 신호가 오면 자기 함수를 실행한다.

## 주로 쓰는 곳

체력이 바뀌면 체력바, 소리, 화면 흔들림이 함께 반응해야 할 때처럼 **하나의 일에 여러 곳이 반응할 때** 쓴다.

## 작성 방법

알리는 쪽이다. `event Action<int, int>`는 정수 두 개를 함께 전달하는 신호라는 뜻이다.

```csharp file event
using System;
using UnityEngine;

public class PlayerStatus : MonoBehaviour
{
    public event Action<int, int> HpChanged;

    [SerializeField] private int maxHp = 5;

    private int hp;

    private void Start()
    {
        hp = maxHp;
        HpChanged?.Invoke(hp, maxHp);
    }

    public void TakeDamage(int damage)
    {
        hp = Mathf.Max(hp - damage, 0);
        HpChanged?.Invoke(hp, maxHp);
    }
}
```

듣는 쪽이다.

```csharp file event
using TMPro;
using UnityEngine;

public class HpLabel : MonoBehaviour
{
    [SerializeField] private PlayerStatus player;
    [SerializeField] private TMP_Text label;

    private void OnEnable()
    {
        player.HpChanged += Show;
    }

    private void OnDisable()
    {
        player.HpChanged -= Show;
    }

    private void Show(int hp, int maxHp)
    {
        label.text = hp + " / " + maxHp;
    }
}
```

| 코드 | 의미 |
|---|---|
| `HpChanged += Show` | 신호가 오면 `Show`를 실행하도록 등록한다 |
| `HpChanged -= Show` | 등록을 취소한다 |
| `HpChanged?.Invoke(...)` | 듣는 쪽이 있으면 알린다. `?.`는 비어 있지 않을 때만 실행한다 |

## 다른 방법과 비교

| 방법 | 장점 | 단점 | 추천 상황 |
|---|---|---|---|
| 함수 직접 호출 | 가장 단순하고 따라가기 쉽다 | 듣는 쪽이 늘 때마다 코드를 고친다 | 반응하는 곳이 한 곳 |
| `event Action` | 듣는 쪽을 자유롭게 추가한다 | 어디서 반응하는지 찾아야 한다 | 반응하는 곳이 여러 곳 |
| `UnityEvent` | Inspector에서 연결한다 | 코드만 봐서는 연결을 알 수 없다 | 버튼, 문, 함정처럼 배치마다 다른 반응 |
| `Update`에서 매번 확인 | 만들기 쉽다 | 바뀌지 않아도 계속 확인한다 | 거의 추천하지 않음 |

## 주의할 점

- 등록했으면 반드시 취소한다. `OnEnable`에서 `+=`, `OnDisable`에서 `-=`를 짝으로 쓴다. 취소하지 않으면 없어진 게임오브젝트의 함수가 호출되어 오류가 난다.
- 처음부터 모든 것을 이벤트로 만들지 않는다. 반응하는 곳이 두 곳 이상이 될 때 바꿔도 늦지 않다.
