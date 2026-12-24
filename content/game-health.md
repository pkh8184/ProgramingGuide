# 5단계: 체력
> 적에 닿으면 체력이 줄고, 0이 되면 게임이 끝난다.

## Enemy 태그 만들기

1. 아무 게임오브젝트나 선택하고 Inspector 위쪽의 **Tag > Add Tag...**를 누른다.
2. **+**를 누르고 `Enemy`를 입력해 저장한다.

## 코드

`PlayerHealth` 스크립트를 만들어 Player에 붙인다. `PlayerMove`는 그대로 둔다. 게임오브젝트 하나에 스크립트를 여러 개 붙일 수 있다.

```csharp file game PlayerHealth
using UnityEngine;

public class PlayerHealth : MonoBehaviour
{
    [SerializeField] private GameManager gameManager;
    [SerializeField] private int hp = 3;

    private void Start()
    {
        gameManager.ShowHp(hp);
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Enemy"))
        {
            Destroy(other.gameObject);
            TakeDamage(1);
        }
    }

    private void TakeDamage(int damage)
    {
        hp -= damage;

        if (hp < 0)
        {
            hp = 0;
        }

        gameManager.ShowHp(hp);

        if (hp == 0)
        {
            gameManager.FinishGame("GAME OVER");
        }
    }
}
```

## 연결

Player를 선택하고 Player Health의 `Game Manager` 항목에 GameManager 게임오브젝트를 끌어다 놓는다.

## 코드 설명

| 부분 | 하는 일 |
|---|---|
| `Destroy(other.gameObject)` | 닿은 적을 없앤다. 같은 적에게 계속 맞지 않게 한다 |
| `hp < 0` 확인 | 체력이 0보다 작아지지 않게 한다 |
| `ShowHp` | 화면 표시는 GameManager에 맡긴다 |

이동과 체력을 다른 파일로 나누었기 때문에, 체력 기능을 고치다가 이동이 망가질 일이 적다.

## 확인

- [ ] 오른쪽 위에 `HP 3`이 나온다.
- [ ] 코인을 먹어도 체력은 줄지 않는다.

데미지는 다음 단계에서 적을 만든 뒤 확인한다.
