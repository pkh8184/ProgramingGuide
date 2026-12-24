# 데이터 에셋 (ScriptableObject)
> 아이템과 몬스터의 설정을 파일로 만들어 Inspector에서 편집한다.

## 뜻

`ScriptableObject`는 게임오브젝트에 붙이지 않고 **파일로 저장하는 데이터**다. 아이템이 100개여도 스크립트는 하나이고, 데이터 파일만 100개 만든다.

## 주로 쓰는 곳

아이템, 무기, 몬스터, 스테이지처럼 **종류가 많고 구조가 같은 데이터**에 쓴다.

## 작성 방법

```csharp file item
using UnityEngine;

[CreateAssetMenu(menuName = "Game/Item Data")]
public class ItemData : ScriptableObject
{
    [SerializeField] private string itemName;
    [SerializeField] private Sprite icon;
    [SerializeField] private int price;

    public string ItemName => itemName;
    public Sprite Icon => icon;
    public int Price => price;
}
```

```csharp file item
using UnityEngine;

public class ItemPickup : MonoBehaviour
{
    [SerializeField] private ItemData data;
    [SerializeField] private SpriteRenderer sprite;

    private void Start()
    {
        sprite.sprite = data.Icon;
        Debug.Log(data.ItemName + ": " + data.Price);
    }
}
```

### 데이터 만드는 순서

1. Project 창에서 오른쪽 클릭하고 **Create > Game > Item Data**를 누른다.
2. 파일을 선택하고 Inspector에서 이름, 그림, 가격을 넣는다.
3. `ItemPickup`의 `Data` 항목에 끌어다 놓는다.

## 비교

| 방법 | 문제점 |
|---|---|
| 아이템마다 스크립트 만들기 | 구조가 같은 코드가 늘어난다 |
| 코드에 숫자 적기 | 값 하나 바꿀 때마다 코드를 고친다 |
| ScriptableObject | 코드를 고치지 않고 데이터만 추가한다 |

## 주의할 점

- **실행 중에 값을 바꾸지 않는다.** Unity 안에서는 바꾼 값이 파일에 남고, 완성된 게임에서는 껐다 켜면 사라진다. 현재 체력처럼 변하는 값은 MonoBehaviour에 둔다.
- 파일 이름과 클래스 이름을 맞춘다.
