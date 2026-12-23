# using
> 다른 네임스페이스에 있는 클래스를 이 파일에서 쓰겠다고 알리는 것.

## 뜻

`using`은 **이 파일에서 어떤 네임스페이스를 쓸지 정하는 줄**이다. [네임스페이스](namespace.html)는 클래스를 모아 둔 묶음이므로, `using`을 적으면 그 묶음에 든 클래스를 이름만으로 쓸 수 있다.

```text
using 네임스페이스이름;
```

| 코드 | 의미 |
|---|---|
| `using` | 가져다 쓴다 |
| `UnityEngine` | 가져올 네임스페이스의 이름 |
| `;` | 명령이 끝났다는 표시 |

## 왜 쓰는가

`Debug`의 전체 이름은 `UnityEngine.Debug`다. `using`이 없으면 쓸 때마다 전체 이름을 적어야 한다.

| 맨 위에 `using UnityEngine;`이 | 출력하는 코드 |
|---|---|
| 없을 때 | `UnityEngine.Debug.Log("시작");` |
| 있을 때 | `Debug.Log("시작");` |

`using`이 기능을 설치하거나 실행하는 것은 아니다. **이름을 줄여 쓰게 해 줄 뿐**이다. 쓰지 않는 `using`이 있어도 게임이 느려지지 않는다.

## 적는 위치

파일의 맨 위, 클래스보다 앞에 적는다. 여러 개면 한 줄에 하나씩 적으며 순서는 상관없다. **파일마다 따로** 적어야 한다.

```csharp file
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;

public class UsingPosition : MonoBehaviour
{
    private List<string> logs = new List<string>();      // System.Collections.Generic

    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)   // UnityEngine.InputSystem
        {
            logs.Add("점프");
            Debug.Log(logs.Count);                           // UnityEngine
        }
    }
}
```

## 이름 읽는 법

점(`.`)은 묶음 안의 묶음을 나타낸다. `System.Collections.Generic`은 System 안의 Collections 안의 Generic이다.

**바깥 묶음을 적어도 안쪽 묶음은 포함되지 않는다.** `using UnityEngine;`만 적으면 `UnityEngine.UI`의 `Button`은 쓸 수 없다. `using UnityEngine.UI;`를 따로 적어야 한다.

## 무엇을 적어야 하는가

### 자주 쓰는 것

| 적을 줄 | 쓸 수 있게 되는 것 | 언제 |
|---|---|---|
| [`using UnityEngine;`](dict-using.html#UnityEngine) | `MonoBehaviour`, `Debug`, `Vector3`, `Rigidbody2D`, `Time`, `Random` | 항상 |
| [`using UnityEngine.InputSystem;`](dict-using.html#UnityEngine.InputSystem) | `Keyboard`, `Mouse` | 키보드, 마우스 입력 |
| [`using TMPro;`](dict-using.html#TMPro) | `TMP_Text` | 화면에 글자 표시 |
| [`using UnityEngine.UI;`](dict-using.html#UnityEngine.UI) | `Button`, `Image`, `Slider` | 버튼, 체력바 |
| [`using UnityEngine.SceneManagement;`](dict-using.html#UnityEngine.SceneManagement) | `SceneManager` | 장면 전환, 재시작 |
| [`using System.Collections.Generic;`](dict-using.html#System.Collections.Generic) | `List`, `Dictionary` | 여러 데이터 묶기 |
| [`using System.Collections;`](dict-using.html#System.Collections) | `IEnumerator` | 몇 초 기다렸다 실행 |

### 필요할 때 쓰는 것

| 적을 줄 | 쓸 수 있게 되는 것 | 언제 |
|---|---|---|
| [`using System;`](dict-using.html#System) | `DateTime`, `Serializable`, `Action` | 현재 시각, 데이터 묶음 저장 |
| [`using System.Linq;`](dict-using.html#System.Linq) | `OrderBy`, `Where`, `Sum` | 리스트 정렬, 고르기, 합계 |
| [`using System.IO;`](dict-using.html#System.IO) | `File`, `Path` | 파일로 저장 |
| [`using UnityEngine.Events;`](dict-using.html#UnityEngine.Events) | `UnityEvent` | Inspector에서 실행할 함수 연결 |
| [`using UnityEngine.EventSystems;`](dict-using.html#UnityEngine.EventSystems) | `IPointerClickHandler` | UI를 누르거나 끌었을 때 |
| [`using UnityEngine.Tilemaps;`](dict-using.html#UnityEngine.Tilemaps) | `Tilemap` | 타일로 만든 맵 |
| [`using UnityEditor;`](dict-using.html#UnityEditor) | `EditorApplication` | Unity 편집기 기능. 게임에는 넣을 수 없다 |

이름을 누르면 예제가 있는 [using 사전](dict-using.html)으로 이동한다. 이것이 전부는 아니지만 초급에서 쓰는 것은 대부분 들어 있다.

## 어떤 using이 필요한지 찾는 방법

1. 오류 문구를 확인한다. `CS0246`(그런 클래스가 없음)이나 `CS0103`(그런 이름이 없음)이면 `using`이 빠졌을 수 있다.
2. 먼저 철자와 대소문자를 확인한다. 틀린 이름은 `using`으로 해결되지 않는다.
3. Visual Studio에서 빨간 줄이 그어진 이름을 누르고 `Ctrl + .`을 누른다. `using ...;` 항목이 나오면 고른다. 자동으로 추가된다.
4. 항목이 여러 개면 위의 표에 있는 네임스페이스를 고른다. 이름이 같은 다른 클래스를 고르면 엉뚱한 오류가 난다.
5. `using` 줄 자체에 오류가 나면 그 기능이 설치되지 않은 것이다. **Window > Package Manager**에서 설치 여부를 확인한다.

## using의 다른 쓰임

같은 단어지만 쓰임이 네 가지다. 초급에서는 1번만 알아도 된다. 나머지는 다른 사람의 코드를 읽을 때 필요하다.

### 1. 네임스페이스 가져오기

지금까지 설명한 것이다. `using UnityEngine;`

### 2. 이름을 정해서 가져오기

```text
using 새이름 = 전체이름;
```

`Random`은 `System`과 `UnityEngine`에 모두 있다. 두 `using`을 함께 쓰면 `Random`이 어느 쪽인지 몰라 오류 `CS0104`가 난다. 이때 어느 쪽인지 정해 준다.

```csharp file
using System;
using UnityEngine;
using Random = UnityEngine.Random;

public class RandomAlias : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(DateTime.Now);          // System
        Debug.Log(Random.Range(1, 7));    // UnityEngine의 Random
    }
}
```

### 3. 클래스 이름까지 생략하기

`using static`을 쓰면 클래스 이름 없이 함수만 적을 수 있다. 어디서 온 함수인지 알기 어려워지므로 초급에서는 쓰지 않는 편이 낫다.

```csharp file
using UnityEngine;
using static UnityEngine.Mathf;

public class StaticUsing : MonoBehaviour
{
    private void Start()
    {
        int hp = Clamp(120, 0, 100);   // Mathf.Clamp에서 Mathf 생략
        Debug.Log(hp);                 // 100
    }
}
```

### 4. 다 쓰면 자동으로 닫기

함수 안에서 `using (...)`으로 쓰면 뜻이 완전히 다르다. 파일처럼 **다 쓴 뒤 닫아야 하는 것**을 중괄호가 끝날 때 자동으로 닫는다.

```csharp file
using System.IO;
using UnityEngine;

public class FileUsing : MonoBehaviour
{
    private void Start()
    {
        string path = Path.Combine(Application.persistentDataPath, "score.txt");

        using (StreamWriter writer = new StreamWriter(path))
        {
            writer.WriteLine("10");
        }   // 여기서 파일이 자동으로 닫힌다

        Debug.Log(File.ReadAllText(path));
    }
}
```

간단히 저장할 때는 `File.WriteAllText`가 더 짧다.

### 구분하는 방법

| 모양 | 위치 | 뜻 |
|---|---|---|
| `using 이름;` | 파일 맨 위 | 네임스페이스 가져오기 |
| `using 새이름 = 전체이름;` | 파일 맨 위 | 이름 정하기 |
| `using static 클래스;` | 파일 맨 위 | 클래스 이름 생략 |
| `using (...) { }` | 함수 안 | 다 쓰면 자동으로 닫기 |

## using이 필요 없는 경우

- 내가 만든 클래스끼리 쓸 때. `namespace`로 감싸지 않았다면 같은 프로젝트의 다른 파일에서 바로 쓸 수 있다.
- 같은 `namespace` 안에 있는 클래스를 쓸 때.
- `int`, `string`, `bool`처럼 C#에 기본으로 있는 자료형을 쓸 때.

## 주의할 점

- `using`은 가져오기, `namespace`는 만들기다.
- `Using`처럼 대문자로 쓰면 오류가 난다. 모두 소문자다.
- 끝에 `;`를 붙인다.
- `using UnityEditor;`가 있는 스크립트는 실행 파일을 만들 때 오류가 난다. 실수로 자동 추가됐다면 지운다.
- 편집기에서 `using` 줄이 흐리게 보이면 이 파일에서 쓰지 않는다는 뜻이다. 지워도 되고 두어도 된다.

## 직접 해보기

1. `UsingPosition`에서 `using UnityEngine.InputSystem;`을 지우고 저장한다. `Keyboard`에서 오류 `CS0103`이 난다.
2. 편집기에서 `Keyboard`를 누르고 `Ctrl + .`으로 다시 추가한다.
