# 프리팹과 생성
> 프리팹은 게임오브젝트를 파일로 저장한 것. 필요할 때 여러 개 만들 수 있다.

## 뜻

프리팹은 컴포넌트와 설정값까지 포함해 저장한 게임오브젝트다. 코드로 똑같은 것을 원하는 만큼 만들 수 있다. 프리팹을 고치면 그것으로 만든 게임오브젝트에도 반영된다.

## 주로 쓰는 곳

적, 총알, 아이템처럼 **여러 개가 필요하거나 실행 중에 생기는 게임오브젝트**에 쓴다.

## 작성 방법

### 프리팹 만들기

1. Hierarchy에서 게임오브젝트를 완성한다.
2. 게임오브젝트를 Project 창으로 끌어다 놓는다. 파일이 생기고 Hierarchy의 이름이 파란색으로 바뀐다.
3. Hierarchy에 남은 게임오브젝트는 지워도 된다.

### 코드로 만들고 없애기

```csharp file
using UnityEngine;

public class CreateExample : MonoBehaviour
{
    [SerializeField] private GameObject prefab;

    private void Start()
    {
        for (int i = 0; i < 3; i++)
        {
            Vector3 position = new Vector3(i * 2f, 0f, 0f);
            GameObject created = Instantiate(prefab, position, Quaternion.identity);
            Destroy(created, 2f);
        }
    }
}
```

| 코드 | 의미 |
|---|---|
| `Instantiate(프리팹, 위치, 회전)` | 게임오브젝트를 만든다 |
| `Quaternion.identity` | 회전하지 않은 상태 |
| `Destroy(게임오브젝트)` | 게임오브젝트를 없앤다 |
| `Destroy(게임오브젝트, 2f)` | 2초 뒤에 없앤다 |
| `Destroy(gameObject)` | 이 스크립트가 붙은 게임오브젝트 자신을 없앤다 |

### 무작위 위치

```csharp
float x = Random.Range(-8f, 8f);
float y = Random.Range(-4f, 4f);
Vector3 position = new Vector3(x, y, 0f);
Debug.Log(position);
```

## 주의할 점

- 프리팹의 Inspector 항목에는 **장면에 있는 게임오브젝트를 연결할 수 없다.** 만들어진 뒤 코드로 찾아야 한다. [적 만들기](game-enemy.html)에서 다룬다.
- `Random.Range`에 정수를 넣으면 마지막 숫자는 나오지 않는다. `Random.Range(1, 7)`은 1부터 6까지다. 소수는 마지막 값도 포함한다.
- 만들기만 하고 없애지 않으면 게임오브젝트가 계속 쌓여 느려진다.

## 직접 해보기

원으로 프리팹을 만들고 `CreateExample`에 연결해 실행한다. 원 3개가 생겼다가 2초 뒤에 사라진다.
