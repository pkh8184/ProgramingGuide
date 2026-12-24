# 무엇을 어디에 적는가
> 같은 코드라도 적는 위치가 틀리면 오류가 난다.

## 위치별로 적을 수 있는 것

| 위치 | 적을 수 있는 것 | 적을 수 없는 것 |
|---|---|---|
| 파일 맨 위 | `using` | 변수, 함수, 명령 |
| 클래스 밖 | `class`, `enum`, `interface`, `namespace` | 변수, 함수, 명령 |
| 클래스 안, 함수 밖 | 변수 만들기, 함수 만들기 | `if`, `for`, 함수 실행, 값 바꾸기 |
| 함수 안 | 명령, `if`, `for`, 잠깐 쓸 변수 | `private`, `public`, `using` 줄 |

## 전체 위치

```csharp file
// ① 파일 맨 위: using
using UnityEngine;

// ② 클래스 밖: 클래스, enum
public enum DoorState { Closed, Open }

public class Door : MonoBehaviour
{
    // ③ 클래스 안, 함수 밖: 여러 함수가 함께 쓰는 변수
    [SerializeField] private float height = 3f;
    private DoorState state = DoorState.Closed;

    // ③ 클래스 안, 함수 밖: 함수 만들기
    public void Open()
    {
        // ④ 함수 안: 명령
        if (state == DoorState.Open)
        {
            return;
        }

        Vector3 target = transform.position + Vector3.up * height;   // 잠깐 쓸 변수
        transform.position = target;
        state = DoorState.Open;
    }
}
```

## 변수를 어디에 만들까

| 만드는 위치 | 쓸 수 있는 곳 | 사라지는 때 | 예시 |
|---|---|---|---|
| 클래스 안, 함수 밖 | 그 클래스의 모든 함수 | 게임오브젝트가 없어질 때 | 체력, 점수 |
| 함수 안 | 그 함수 안 | 함수가 끝날 때 | 계산 중간 값 |
| `if`, `for` 안 | 그 중괄호 안 | 중괄호가 끝날 때 | 반복 번호 `i` |

**다음 프레임에도 기억해야 하면 함수 밖**에 만든다. 함수 안의 변수는 실행할 때마다 새로 만들어진다.

## 자주 틀리는 위치

### 함수 밖에 명령을 적음

```csharp error:CS1519 file
using UnityEngine;

public class WrongPlace : MonoBehaviour
{
    private int hp = 100;
    hp = 50;
}
```

`hp = 50;`은 명령이므로 `Start` 같은 함수 안에 적는다.

### 함수 안에 private을 적음

```csharp error:CS0106 file
using UnityEngine;

public class WrongPrivate : MonoBehaviour
{
    private void Start()
    {
        private void Attack()
        {
        }
    }
}
```

`Attack`을 `Start`의 `}` 다음으로 옮긴다.

### 중괄호 안의 변수를 밖에서 씀

```csharp error:CS0103
int hp = 10;
if (hp > 0)
{
    int bonus = 5;
}
Debug.Log(bonus);
```

`int bonus = 0;`을 `if` 위에서 만들고, 안에서는 `bonus = 5;`로 값만 바꾼다.

## 순서가 중요한 곳과 아닌 곳

| 대상 | 순서 |
|---|---|
| 함수 안의 명령 | 중요하다. 위에서 아래로 실행된다 |
| 함수 안의 변수 | 중요하다. 만든 다음 줄부터 쓸 수 있다 |
| 클래스 안의 함수끼리 | 상관없다. 아래에 있는 함수도 호출할 수 있다 |
| 클래스 안의 변수와 함수 | 상관없다. 보통 변수를 위에 모은다 |

## 관련 페이지

[코드 읽는 법](code-structure.html), [접근 제한자](access.html), [using](using.html)
