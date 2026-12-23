# 네임스페이스
> 클래스를 묶어 구분하는 이름.

## 뜻

네임스페이스는 관련된 클래스를 모아 붙인 이름이다. 파일을 폴더에 나누어 넣듯 클래스를 나누어 둔 것이다.

지금까지 배운 것을 큰 순서로 나열하면 다음과 같다.

```text
네임스페이스 UnityEngine      클래스를 모은 것
└ 클래스 Debug               변수와 함수를 모은 것
   └ 함수 Log                동작 하나
```

`Debug.Log`는 UnityEngine 네임스페이스에 있는 Debug 클래스의 Log 함수다.

## 왜 쓰는가

1. **필요한 기능을 가져오기 위해**: Unity에는 클래스가 수천 개 있다. 파일마다 어떤 묶음을 쓸지 알려 주어야 한다.
2. **이름이 겹치지 않게 하기 위해**: 내가 만든 `Shop`과 다른 사람이 만든 `Shop`이 있어도 네임스페이스가 다르면 구분된다.

## 가져다 쓰기: using

여기서는 기본만 설명한다. 종류별 내용과 오류 해결은 [using](using.html) 페이지에 있다.

파일 맨 위에 `using 이름;`을 적는다. 이 네임스페이스의 클래스를 쓰겠다는 뜻이다.

`using`이 없으면 쓸 때마다 전체 이름을 적어야 한다.

```csharp file
public class LongName : UnityEngine.MonoBehaviour
{
    private void Start()
    {
        UnityEngine.Debug.Log("전체 이름으로 쓰기");
    }
}
```

`using`을 적으면 앞부분을 생략할 수 있다. 두 코드의 결과는 같다.

```csharp file
using UnityEngine;

public class ShortName : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("줄여서 쓰기");
    }
}
```

### 무엇을 적어야 하는가

| 쓰려는 것 | 필요한 네임스페이스 |
|---|---|
| `Debug`, `Vector3`, `Rigidbody2D` 등 기본 기능 | `UnityEngine` |
| `Keyboard`, `Mouse` | `UnityEngine.InputSystem` |
| `SceneManager` | `UnityEngine.SceneManagement` |
| `TMP_Text` | `TMPro` |
| `List` | `System.Collections.Generic` |

모두 외울 필요는 없다. `using UnityEngine;`은 항상 적고, 나머지는 해당 기능을 쓸 때 추가한다. 각각의 내용은 [using 사전](dict-using.html)에 있다.

## 직접 만들기: namespace

클래스를 `namespace 이름 { }`으로 감싼다.

```csharp file
using UnityEngine;

namespace CoinRush
{
    public class Shop : MonoBehaviour
    {
        private void Start()
        {
            Debug.Log("상점 시작");
        }
    }
}
```

다른 파일에서 이 `Shop`을 쓰려면 맨 위에 `using CoinRush;`를 적는다.

처음에는 직접 만들지 않아도 된다. 프로젝트가 커지거나 외부 에셋과 클래스 이름이 겹칠 때 쓴다. 이 가이드의 예시 게임도 만들지 않는다.

## 주의할 점

- `using`은 가져오는 것이고 `namespace`는 만드는 것이다.
- 필요한 `using`을 빠뜨리면 오류 `CS0246`이나 `CS0103`이 난다.
- `using`은 클래스보다 위에 적는다.
- `Random`은 `System`과 `UnityEngine`에 모두 있다. 두 `using`을 함께 쓰면 어느 쪽인지 몰라 오류가 난다. 이때는 `UnityEngine.Random`처럼 전체 이름을 적는다.

## 직접 해보기

`HelloCode`에서 `using UnityEngine;`을 지우고 저장한다. Console에 어떤 오류가 나오는지 확인하고 되돌린다.
