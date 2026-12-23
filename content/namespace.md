# 네임스페이스
> 클래스를 묶어 구분하는 이름.

## 뜻

네임스페이스는 관련된 클래스를 묶는 이름이다. 컴퓨터의 폴더처럼, 묶음이 다르면 같은 이름의 클래스가 있어도 구분된다.

## 주로 쓰는 곳

- **가져다 쓰기**: Unity가 만들어 둔 기능을 쓸 때. 거의 모든 파일에서 쓴다.
- **직접 만들기**: 프로젝트가 커지거나 외부 에셋과 클래스 이름이 겹칠 때. 처음에는 만들지 않아도 된다.

## 작성 방법

### 가져다 쓰기

파일 맨 위에 `using 이름;`을 적는다.

```csharp file
using UnityEngine;                  // Unity 기본 기능
using UnityEngine.InputSystem;      // 키보드, 마우스 입력
using UnityEngine.SceneManagement;  // 장면 전환
using TMPro;                        // 화면에 글자 표시
using System.Collections.Generic;   // 리스트

public class UsingExample : MonoBehaviour
{
}
```

필요한 것만 적으면 된다. `Debug.Log`를 쓸 수 있는 것은 `using UnityEngine;` 덕분이다.

### 직접 만들기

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

클래스를 `namespace 이름 { }`으로 감싼다. 다른 파일에서 `Shop`을 쓰려면 맨 위에 `using CoinRush;`를 적는다.

## 주의할 점

- 필요한 `using`을 빠뜨리면 오류 `CS0246`이나 `CS0103`이 난다.
- `using`은 클래스보다 위에 적는다.
- `Random`처럼 `System`과 `UnityEngine`에 모두 있는 이름이 있다. 두 `using`을 함께 쓰면 어느 쪽인지 몰라 오류가 난다. 이때는 `UnityEngine.Random`처럼 전부 적는다.

## 직접 해보기

`HelloCode`에서 `using UnityEngine;`을 지우고 저장한다. Console에 어떤 오류가 나오는지 확인하고 되돌린다.
