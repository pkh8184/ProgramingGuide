# 6단계: 적
> 플레이어를 따라오는 적을 만들고 프리팹으로 저장한다.

## 게임오브젝트 만들기

1. **2D Object > Sprites > Square**를 만들고 이름을 `Enemy`로 바꾼다.
2. **Tag**를 `Enemy`로 바꾼다.
3. Position은 X `-6`, Y `3`, Z `0`으로 바꾼다.
4. Scale은 X `0.7`, Y `0.7`, Z `1`로 바꾼다.
5. 색은 빨간색으로 바꾼다.
6. Box Collider 2D를 붙이고 **Is Trigger를 켠다.**

## 코드

`Enemy` 스크립트를 만들어 Enemy에 붙인다.

```csharp file game Enemy
using UnityEngine;

public class Enemy : MonoBehaviour
{
    [SerializeField] private float speed = 2f;

    private Transform target;

    private void Start()
    {
        target = GameObject.FindWithTag("Player").transform;
    }

    private void Update()
    {
        transform.position = Vector3.MoveTowards(
            transform.position, target.position, speed * Time.deltaTime);
    }
}
```

## 코드 설명

`target`을 Inspector로 연결하지 않고 코드로 찾는 이유가 있다. 적은 곧 프리팹이 되는데, **프리팹에는 장면에 있는 게임오브젝트를 연결할 수 없다.** 그래서 적이 만들어질 때 `Player` 태그가 붙은 게임오브젝트를 찾는다.

플레이어의 속도는 6, 적의 속도는 2다. 적이 플레이어보다 느려야 피할 수 있다.

## 확인

- [ ] 적이 플레이어를 따라온다.
- [ ] 닿으면 적이 사라지고 `HP 2`가 된다.

## 프리팹으로 저장

1. 실행을 멈춘다.
2. Hierarchy의 Enemy를 `Prefabs` 폴더로 끌어다 놓는다.
3. Hierarchy에 남은 Enemy를 지운다. 다음 단계에서 코드로 만든다.
