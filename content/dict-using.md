# using 사전 (네임스페이스)
> using 뒤에 적는 네임스페이스마다 무엇이 들어 있고 언제 쓰는지 정리한다.

`using`이 무엇인지는 [using](using.html) 페이지에서 설명한다.

## 자주 쓰는 것

### UnityEngine {using UnityEngine;|UnityEngine\.(?=MonoBehaviour|Debug|Random|Mathf)}
Unity의 기본 기능이 들어 있다. 모든 Unity 스크립트에 적는다.

- **들어 있는 것**: `MonoBehaviour`, `Debug`, `GameObject`, `Transform`, `Vector3`, `Rigidbody2D`, `Time`, `Random`, `Mathf` 등
- **빠뜨리면**: `MonoBehaviour`에서 `CS0246`이 난다.

```csharp file
using UnityEngine;

public class EngineExample : MonoBehaviour
{
    private void Start()
    {
        transform.position = new Vector3(2f, 0f, 0f);
        Debug.Log("이동함");
    }
}
```

### UnityEngine.InputSystem {using UnityEngine\.InputSystem;}
키보드, 마우스, 게임패드 입력 기능이 들어 있다.

- **들어 있는 것**: `Keyboard`, `Mouse`, `Gamepad`
- **빠뜨리면**: `Keyboard`에서 `CS0103`이 난다.
- Input System 패키지가 설치되어 있어야 한다. 이 가이드의 2D 프로젝트에는 들어 있다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class InputNamespace : MonoBehaviour
{
    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            Debug.Log("스페이스");
        }
    }
}
```

### TMPro {using TMPro;}
화면에 글자를 표시하는 TextMeshPro 기능이 들어 있다.

- **들어 있는 것**: `TMP_Text`, `TextMeshProUGUI`, `TMP_InputField`
- **빠뜨리면**: `TMP_Text`에서 `CS0246`이 난다.
- 이름이 `UnityEngine`으로 시작하지 않지만 Unity가 제공한다.

```csharp file
using TMPro;
using UnityEngine;

public class TextNamespace : MonoBehaviour
{
    [SerializeField] private TMP_Text scoreText;

    private void Start()
    {
        scoreText.text = "Score 0";
    }
}
```

### UnityEngine.UI {using UnityEngine\.UI;}
버튼, 이미지, 슬라이더 같은 화면 UI 기능이 들어 있다.

- **들어 있는 것**: `Button`, `Image`, `Slider`, `Toggle`
- **빠뜨리면**: `Button`에서 `CS0246`이 난다.
- 글자는 여기 있는 `Text` 대신 `TMPro`의 `TMP_Text`를 쓴다.

```csharp file
using UnityEngine;
using UnityEngine.UI;

public class HpBar : MonoBehaviour
{
    [SerializeField] private Image bar;

    public void Show(float hp, float maxHp)
    {
        bar.fillAmount = hp / maxHp;   // 0이면 비어 있고 1이면 가득 참
    }
}
```

`fillAmount`를 쓰려면 Image에 그림(Source Image)을 넣고 Image Type을 **Filled**로 바꾼다.

### UnityEngine.SceneManagement {using UnityEngine\.SceneManagement;}
장면을 열고 바꾸는 기능이 들어 있다.

- **들어 있는 것**: `SceneManager`, `Scene`
- **빠뜨리면**: `SceneManager`에서 `CS0103`이 난다.

```csharp file
using UnityEngine;
using UnityEngine.SceneManagement;

public class SceneNamespace : MonoBehaviour
{
    public void Restart()
    {
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
    }
}
```

### System.Collections.Generic {using System\.Collections\.Generic;}
자료형을 정해서 여러 데이터를 묶는 기능이 들어 있다. C#이 제공한다.

- **들어 있는 것**: `List`(순서대로 묶기), `Dictionary`(이름표로 찾기)
- **빠뜨리면**: `List`에서 `CS0246`이 난다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class ListNamespace : MonoBehaviour
{
    private List<string> items = new List<string>();
    private Dictionary<string, int> prices = new Dictionary<string, int>();

    private void Start()
    {
        items.Add("포션");
        prices["포션"] = 50;
        Debug.Log(prices["포션"]);   // 50
    }
}
```

### System.Collections {using System\.Collections;}
여러 데이터를 차례로 다루는 기본 기능이 들어 있다. Unity에서는 **코루틴**에 필요한 `IEnumerator` 때문에 쓴다.

- **들어 있는 것**: `IEnumerator`
- **코루틴**: 중간에 기다렸다가 이어서 실행할 수 있는 함수
- `System.Collections.Generic`과 다른 것이다. `List`를 쓰려면 Generic이 붙은 쪽을 적는다.

```csharp file
using System.Collections;
using UnityEngine;

public class WaitExample : MonoBehaviour
{
    private void Start()
    {
        StartCoroutine(ShowLater());
    }

    private IEnumerator ShowLater()
    {
        Debug.Log("준비");
        yield return new WaitForSeconds(2f);   // 2초 기다림
        Debug.Log("시작");
    }
}
```

## 필요할 때 쓰는 것

### System {using System;|\bSystem\.(?=IO|Math\b|Console\b|StringSplitOptions\b)}
C#의 기본 기능이 들어 있다.

- **들어 있는 것**: `DateTime`(날짜와 시각), `Serializable`(Inspector에 표시할 데이터 묶음), `Action`(함수를 담는 자료형), `Math`
- **주의**: `Random`이 `UnityEngine`에도 있다. 함께 쓰면 `CS0104` 오류가 난다. [해결 방법](using.html)

```csharp file
using System;
using UnityEngine;

public class SystemNamespace : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(DateTime.Now);   // 현재 날짜와 시각
    }
}
```

### System.Linq {using System\.Linq;}
배열과 리스트에서 원하는 것을 고르거나 정렬하는 기능이 들어 있다.

- **들어 있는 것**: `OrderBy`(정렬), `Where`(고르기), `Sum`(합계), `Max`(최댓값), `ToList`(리스트로 바꾸기)
- 편하지만 호출할 때마다 메모리를 쓴다. `Update`에서 매번 쓰지 않는다.

```csharp file
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

public class LinqNamespace : MonoBehaviour
{
    private void Start()
    {
        List<int> scores = new List<int> { 30, 10, 20 };

        Debug.Log(scores.Sum());   // 60
        Debug.Log(scores.Max());   // 30
    }
}
```

### System.IO {using System\.IO;|\bSystem\.IO\.(?=File|Path)}
파일을 읽고 쓰는 기능이 들어 있다.

- **들어 있는 것**: `File`(읽기, 쓰기), `Path`(파일 위치 만들기), `StreamWriter`
- **쓰는 곳**: 게임 저장
- 저장 위치는 `Application.persistentDataPath`를 쓴다.

```csharp file
using System.IO;
using UnityEngine;

public class SaveNamespace : MonoBehaviour
{
    private void Start()
    {
        string path = Path.Combine(Application.persistentDataPath, "score.txt");

        File.WriteAllText(path, "10");
        Debug.Log(File.ReadAllText(path));   // 10
    }
}
```

### UnityEngine.Events {using UnityEngine\.Events;}
Inspector에서 실행할 함수를 연결하는 기능이 들어 있다.

- **들어 있는 것**: `UnityEvent`
- 버튼의 On Click처럼, 어떤 일이 생겼을 때 실행할 함수를 코드 없이 고를 수 있다.

```csharp file
using UnityEngine;
using UnityEngine.Events;

public class EventNamespace : MonoBehaviour
{
    [SerializeField] private UnityEvent onOpen;

    public void Open()
    {
        onOpen.Invoke();   // Inspector에서 연결한 함수를 실행
    }
}
```

### UnityEngine.EventSystems {using UnityEngine\.EventSystems;}
UI를 누르거나 끌었을 때를 알아내는 기능이 들어 있다.

- **들어 있는 것**: `IPointerClickHandler`(누름), `IDragHandler`(끌기), `PointerEventData`(누른 위치 등의 정보)
- 클래스 이름 뒤에 쉼표로 이어 적고, 정해진 이름의 함수를 만든다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class ClickNamespace : MonoBehaviour, IPointerClickHandler
{
    public void OnPointerClick(PointerEventData eventData)
    {
        Debug.Log("UI를 눌렀다");
    }
}
```

### UnityEngine.Tilemaps {using UnityEngine\.Tilemaps;}
타일을 깔아 만든 맵을 다루는 기능이 들어 있다.

- **들어 있는 것**: `Tilemap`, `TileBase`
- **쓰는 곳**: 실행 중에 타일을 놓거나 없앨 때

```csharp file
using UnityEngine;
using UnityEngine.Tilemaps;

public class TileNamespace : MonoBehaviour
{
    [SerializeField] private Tilemap ground;

    private void Start()
    {
        Vector3Int cell = ground.WorldToCell(transform.position);
        ground.SetTile(cell, null);   // 이 게임오브젝트가 있는 칸의 타일을 없앤다
    }
}
```

### UnityEditor {using UnityEditor;}
Unity 편집기 자체를 다루는 기능이 들어 있다. **완성된 게임에는 넣을 수 없다.**

- **들어 있는 것**: `EditorApplication`, `MenuItem`
- 이 줄이 일반 스크립트에 있으면 실행 파일을 만들 때 오류가 난다. 쓸 때는 `Editor`라는 이름의 폴더에 스크립트를 둔다.

```csharp file
using UnityEditor;
using UnityEngine;

public class EditorNamespace
{
    [MenuItem("Tools/Hello")]   // 메뉴에 Tools > Hello를 추가
    private static void Hello()
    {
        Debug.Log("메뉴를 눌렀다");
    }
}
```

## 앱과 성능에 쓰는 것

### System.Text {using System\.Text;}
글자를 이어 붙이는 `StringBuilder`를 쓸 때.

```csharp file
using System.Text;
using UnityEngine;

public class TextUsing : MonoBehaviour
{
    private void Start()
    {
        StringBuilder text = new StringBuilder("시작");
        Debug.Log(text);
    }
}
```

### UnityEngine.Serialization {using UnityEngine\.Serialization;}
변수 이름을 바꿔도 Inspector의 값을 지키는 `FormerlySerializedAs`를 쓸 때.

### UnityEngine.Android {using UnityEngine\.Android;}
안드로이드 권한을 요청할 때.

### UnityEngine.InputSystem.EnhancedTouch {using UnityEngine\.InputSystem\.EnhancedTouch;|UnityEngine\.InputSystem\.EnhancedTouch(?=\.Touch)}
여러 손가락의 터치를 하나씩 다룰 때.

### Unity.Collections {using Unity\.Collections;}
Job에서 쓰는 배열 `NativeArray`를 쓸 때.

### Unity.Jobs {using Unity\.Jobs;}
계산을 여러 코어에 나누는 Job을 쓸 때.

### Unity.Burst {using Unity\.Burst;}
Job을 빠른 기계어로 바꾸는 `[BurstCompile]`을 쓸 때.

### UnityEngine.Profiling {using UnityEngine\.Profiling;}
Profiler에 직접 이름을 붙여 측정할 때.

### UnityEngine.U2D {using UnityEngine\.U2D;}
스프라이트 아틀라스에서 그림을 꺼낼 때.

### UnityEngine.Rendering {using UnityEngine\.Rendering;}
화면을 그리는 횟수 같은 그래픽 설정을 다룰 때.

### UnityEngine.Pool {using UnityEngine\.Pool;}
`ObjectPool`을 쓸 때 적는다. [오브젝트 풀](object-pool.html)
