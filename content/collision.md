# 충돌
> 게임오브젝트끼리 닿았는지 확인하는 방법.

## 뜻

게임오브젝트에 **Collider 2D**를 붙이면 닿았을 때 Unity가 정해진 함수를 자동으로 호출한다. 두 종류가 있다.

| 종류 | 닿았을 때 | 호출되는 함수 |
|---|---|---|
| 일반 충돌 | 서로 막힌다 | `OnCollisionEnter2D` |
| 트리거 | 통과하지만 닿은 것은 안다 | `OnTriggerEnter2D` |

## 주로 쓰는 곳

- **일반 충돌**: 벽, 바닥
- **트리거**: 코인 획득, 도착 지점, 데미지 범위

## 작성 방법

### 필요한 설정

1. 두 게임오브젝트 모두 Collider 2D가 있어야 한다.
2. 둘 중 하나에는 Rigidbody 2D가 있어야 한다. 보통 움직이는 쪽에 붙인다.
3. 트리거로 쓸 Collider는 Inspector에서 **Is Trigger**를 켠다.

### 태그로 상대 구분하기

**태그**는 게임오브젝트를 구분하는 이름표다. 플레이어를 선택하고 Inspector 위쪽의 **Tag**를 `Player`로 바꾼다.

```csharp file
using UnityEngine;

public class Goal : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Player"))
        {
            Debug.Log("도착");
        }
    }
}
```

`other`에는 닿은 상대의 정보가 들어온다. `CompareTag`는 태그가 같은지 확인한다.

### 일반 충돌

```csharp file
using UnityEngine;

public class Wall : MonoBehaviour
{
    private void OnCollisionEnter2D(Collision2D collision)
    {
        Debug.Log(collision.gameObject.name + "이(가) 벽에 닿음");
    }
}
```

## 주의할 점

충돌이 감지되지 않으면 순서대로 확인한다.

1. 두 게임오브젝트에 모두 Collider **2D**가 있는가? 이름에 2D가 없는 것은 3D용이라 함께 동작하지 않는다.
2. 둘 중 하나에 Rigidbody 2D가 있는가?
3. 트리거 함수를 썼다면 Is Trigger가 켜져 있는가?
4. 함수 이름에 `2D`가 있고, 대소문자가 정확한가?
5. 태그 이름이 정확한가? 직접 만든 태그는 게임오브젝트에 지정까지 해야 한다.

## 직접 해보기

[이동](movement.html)에서 만든 플레이어에 Circle Collider 2D를 붙이고 태그를 `Player`로 바꾼다. 다른 원에 `Goal`과 트리거 Collider를 붙인 뒤 닿아 본다.
